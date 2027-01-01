// Builds the weekly email from the repo-root prompts.json and metrics.json,
// and hands it to Bento as a broadcast.
//
//   pnpm newsletter            render to .newsletter/weekly.html, send nothing
//   pnpm newsletter --draft    also create a draft broadcast in Bento
//   pnpm newsletter --send     create it approved; Bento sends it in an hour
//   --date=2026-12-21          build the issue as of another day
import { Buffer } from "node:buffer";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";
import process from "node:process";
import { render } from "@react-email/render";
import WeeklyEmail, { previewFor, subjectFor, UNSUBSCRIBE_PLACEHOLDER } from "@/emails/weekly";
import { buildIssue } from "@/lib/newsletter";
import type { Prompt } from "@/lib/prompts";
import { SITE_NAME } from "@/lib/site";

// Run from site/, as `pnpm newsletter` does; the data lives one level up.
const site = process.cwd();
const root = join(site, "..");
const args = process.argv.slice(2);
const mode = args.includes("--send") ? "send" : args.includes("--draft") ? "draft" : "preview";
const date =
  args.find((a) => a.startsWith("--date="))?.slice("--date=".length) ?? new Date().toISOString().slice(0, 10);
if (!/^\d{4}-\d{2}-\d{2}$/u.test(date)) {
  throw new Error(`--date must look like 2026-12-21, got ${date}`);
}

// A scheduled send waits this long, which leaves time to cancel it in Bento.
const SEND_DELAY_MS = 60 * 60 * 1000;
const TWEET_ID = /\/status\/(?<id>\d+)/u;

const { prompts } = JSON.parse(readFileSync(join(root, "prompts.json"), "utf8")) as { prompts: Prompt[] };
const { tweets } = JSON.parse(readFileSync(join(root, "metrics.json"), "utf8")) as {
  tweets: Record<string, { likes?: number }>;
};

const issue = buildIssue(
  prompts,
  (p) => {
    const { id } = p.source.url?.match(TWEET_ID)?.groups ?? {};
    return (id === undefined ? undefined : tweets[id]?.likes) ?? null;
  },
  date,
);

// No top-level await: without "type": "module" this file runs as CommonJS.
async function main() {
  // Prompt text is quoted in the email and Bento runs the whole body through
  // Liquid, so braces in a prompt must not read as tags. Only then does the
  // real unsubscribe tag go in.
  const html = (await render(<WeeklyEmail issue={issue} />))
    .replaceAll("{{", "&#123;&#123;")
    .replaceAll("{%", "&#123;%")
    .replaceAll(UNSUBSCRIBE_PLACEHOLDER, "{{ visitor.unsubscribe_url }}");
  const subject = subjectFor(issue);

  mkdirSync(join(site, ".newsletter"), { recursive: true });
  writeFileSync(join(site, ".newsletter", "weekly.html"), html);
  console.log(`${date}: ${issue.fresh.length + issue.moreFresh} new, ${issue.top.length} top. Subject: ${subject}`);

  if (mode !== "preview") {
    if (issue.fresh.length === 0) {
      // An issue with nothing new is not worth an inbox slot.
      console.log("No new prompts this week; nothing sent.");
    } else {
      await createBroadcast(html, subject);
    }
  }
}

function env(name: `BENTO_${string}`) {
  const value = process.env[name];
  if (!value) {
    throw new Error(`Set ${name} to use --${mode}`);
  }
  return value;
}

async function createBroadcast(html: string, subject: string) {
  const auth = Buffer.from(`${env("BENTO_PUBLISHABLE_KEY")}:${env("BENTO_SECRET_KEY")}`).toString("base64");
  const tags = process.env.BENTO_INCLUSIVE_TAGS;
  const broadcast = {
    name: `${SITE_NAME} weekly ${date}`,
    subject,
    content: html,
    type: "raw",
    from: { name: SITE_NAME, email: env("BENTO_FROM_EMAIL") },
    inbox_snippet: previewFor(issue),
    // Unset, the broadcast goes to every subscriber on the Bento site.
    ...(tags && { inclusive_tags: tags }),
    ...(mode === "send" && { send_at: new Date(Date.now() + SEND_DELAY_MS).toISOString(), approved: true }),
  };
  const res = await fetch(
    `https://app.bentonow.com/api/v1/batch/broadcasts?site_uuid=${encodeURIComponent(env("BENTO_SITE_UUID"))}`,
    {
      method: "POST",
      headers: {
        authorization: `Basic ${auth}`,
        "Content-Type": "application/json",
        // Bento's Cloudflare rules drop requests that have no User-Agent.
        "User-Agent": "good-prompts-newsletter/1.0",
      },
      body: JSON.stringify({ broadcasts: [broadcast] }),
    },
  );
  const text = await res.text();
  if (!res.ok) {
    throw new Error(`Bento answered ${res.status}: ${text.slice(0, 500)}`);
  }
  console.log(mode === "send" ? `Scheduled for ${broadcast.send_at}.` : "Draft created.", text.slice(0, 500));
}

main().catch((error: unknown) => {
  console.error(error);
  process.exitCode = 1;
});
