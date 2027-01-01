import {
  Body,
  Button,
  Container,
  Head,
  Heading,
  Hr,
  Html,
  Link,
  Preview,
  Section,
  Text,
} from "@react-email/components";
import type { CSSProperties } from "react";
import type { Entry, Issue } from "@/lib/newsletter";
import { EDIT_URL } from "@/lib/repo";
import { LUCKY_PATH, PROD_URL, promptPath, SITE_NAME } from "@/lib/site";

/** Swapped for Bento's Liquid unsubscribe tag after rendering; see scripts/newsletter.tsx. */
export const UNSUBSCRIBE_PLACEHOLDER = "https://unsubscribe.invalid/";

// The site's dark palette as hex: mail clients don't understand oklch().
const C = {
  bg: "#0f0e0d",
  card: "#171615",
  border: "#2b2a28",
  text: "#ecebe8",
  muted: "#b5b2ad",
  burn: "#f59a36",
};
const MONO = 'ui-monospace, SFMono-Regular, Menlo, Consolas, "Liberation Mono", monospace';
const PROMPT_CHARS = 320;

const s = {
  body: { backgroundColor: C.bg, color: C.text, fontFamily: MONO, margin: 0, padding: "24px 0" },
  container: { maxWidth: "600px", margin: "0 auto", padding: "0 20px" },
  brand: { color: C.text, fontSize: "15px", fontWeight: 600, textDecoration: "none" },
  date: { color: C.muted, fontSize: "12px", margin: "4px 0 0" },
  h1: { color: C.text, fontSize: "24px", lineHeight: "30px", fontWeight: 600, margin: "28px 0 8px" },
  h2: { color: C.burn, fontSize: "12px", fontWeight: 600, letterSpacing: "0.08em", margin: "0 0 16px" },
  lede: { color: C.muted, fontSize: "14px", lineHeight: "22px", margin: 0 },
  hr: { borderColor: C.border, margin: "28px 0" },
  title: { color: C.text, fontSize: "16px", lineHeight: "22px", fontWeight: 600, textDecoration: "underline" },
  meta: { color: C.muted, fontSize: "12px", lineHeight: "18px", margin: "4px 0 0" },
  use: { color: C.muted, fontSize: "13px", lineHeight: "20px", margin: "10px 0 0" },
  prompt: {
    backgroundColor: C.card,
    border: `1px solid ${C.border}`,
    borderRadius: "10px",
    color: C.text,
    fontSize: "13px",
    lineHeight: "20px",
    margin: "12px 0 0",
    padding: "12px 14px",
    whiteSpace: "pre-wrap",
    wordBreak: "break-word",
  },
  more: { color: C.burn, fontSize: "13px", textDecoration: "none" },
  rank: { color: C.burn, fontSize: "14px", lineHeight: "22px", margin: "0 0 12px" },
  button: {
    backgroundColor: C.burn,
    borderRadius: "10px",
    color: C.bg,
    fontFamily: MONO,
    fontSize: "14px",
    fontWeight: 600,
    padding: "12px 20px",
    textDecoration: "none",
  },
  footer: { color: C.muted, fontSize: "12px", lineHeight: "18px", margin: "0 0 6px" },
  footerLink: { color: C.muted, textDecoration: "underline" },
} satisfies Record<string, CSSProperties>;

const url = (path: string) => new URL(path, PROD_URL).toString();
const likes = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

/** "2026-12-21" -> "21 December 2026". */
function longDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

function meta(e: Entry) {
  return [e.category, e.author ? `by ${e.author}` : null, e.likes === null ? null : `♥ ${likes.format(e.likes)}`]
    .filter(Boolean)
    .join(" · ");
}

function excerpt(text: string) {
  return text.length > PROMPT_CHARS ? `${text.slice(0, PROMPT_CHARS).trimEnd()}…` : text;
}

export function subjectFor(issue: Issue) {
  const [first] = issue.fresh;
  if (!first) {
    return `${SITE_NAME}: the month's most liked prompts`;
  }
  const rest = issue.fresh.length + issue.moreFresh - 1;
  return rest > 0 ? `${first.title} + ${rest} more new prompts` : `New prompt: ${first.title}`;
}

export function previewFor(issue: Issue) {
  const count = issue.fresh.length + issue.moreFresh;
  return count > 0
    ? `${count} new ${count === 1 ? "prompt" : "prompts"} for your coding agent this week.`
    : "Nothing new this week, so here are the month's most liked prompts.";
}

export default function WeeklyEmail({ issue }: { issue: Issue }) {
  const count = issue.fresh.length + issue.moreFresh;

  return (
    <Html lang="en">
      <Head>
        <meta name="color-scheme" content="dark" />
        <meta name="supported-color-schemes" content="dark" />
      </Head>
      <Preview>{previewFor(issue)}</Preview>
      <Body style={s.body}>
        <Container style={s.container}>
          <Link href={url("/")} style={s.brand}>
            {SITE_NAME}
          </Link>
          <Text style={s.date}>Week ending {longDate(issue.date)}</Text>

          <Heading as="h1" style={s.h1}>
            {count > 0 ? `${count} new ${count === 1 ? "prompt" : "prompts"} this week` : "A quiet week"}
          </Heading>
          <Text style={s.lede}>
            {count > 0
              ? "One-shot prompts for Claude Code, Codex and other coding agents, collected from X.com. Copy one and let your agent rip."
              : "No new prompts were added this week. Here are the most liked ones from the last month instead."}
          </Text>

          {issue.fresh.length > 0 && (
            <>
              <Hr style={s.hr} />
              <Heading as="h2" style={s.h2}>
                NEW THIS WEEK
              </Heading>
              {issue.fresh.map((e) => (
                <Section key={e.id} style={{ margin: "0 0 28px" }}>
                  <Link href={url(promptPath(e.id))} style={s.title}>
                    {e.title}
                  </Link>
                  <Text style={s.meta}>{meta(e)}</Text>
                  <Text style={s.use}>{e.use_when}</Text>
                  <Text style={s.prompt}>{excerpt(e.prompt)}</Text>
                  <Text style={{ margin: "10px 0 0" }}>
                    <Link href={url(promptPath(e.id))} style={s.more}>
                      Open and copy →
                    </Link>
                  </Text>
                </Section>
              ))}
              {issue.moreFresh > 0 && (
                <Text style={{ margin: 0 }}>
                  <Link href={url("/#prompts")} style={s.more}>
                    + {issue.moreFresh} more on the site →
                  </Link>
                </Text>
              )}
            </>
          )}

          {issue.top.length > 0 && (
            <>
              <Hr style={s.hr} />
              <Heading as="h2" style={s.h2}>
                TOP PROMPTS, LAST 30 DAYS
              </Heading>
              {issue.top.map((e, i) => (
                <Text key={e.id} style={s.rank}>
                  {i + 1}.{" "}
                  <Link href={url(promptPath(e.id))} style={{ ...s.title, fontSize: "14px" }}>
                    {e.title}
                  </Link>
                  <br />
                  <span style={{ color: C.muted, fontSize: "12px" }}>{meta(e)}</span>
                </Text>
              ))}
            </>
          )}

          <Hr style={s.hr} />
          <Section style={{ textAlign: "center" }}>
            <Text style={{ ...s.lede, margin: "0 0 16px" }}>Can&apos;t choose? Let us pick one for you.</Text>
            <Button href={url(LUCKY_PATH)} style={s.button}>
              I&apos;m feeling lucky
            </Button>
          </Section>

          <Hr style={s.hr} />
          <Text style={s.footer}>
            You get this because you signed up at{" "}
            <Link href={url("/")} style={s.footerLink}>
              goodprompts.bot
            </Link>
            . Prompts belong to whoever posted them.
          </Text>
          <Text style={s.footer}>
            <Link href={UNSUBSCRIBE_PLACEHOLDER} style={s.footerLink}>
              Unsubscribe
            </Link>
            <span> · </span>
            <Link href={EDIT_URL} style={s.footerLink}>
              Add a prompt
            </Link>
          </Text>
        </Container>
      </Body>
    </Html>
  );
}
