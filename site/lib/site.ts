import process from "node:process";
import type { Prompt } from "@/lib/prompts";

export const SITE_NAME = "Good Prompts";

/** The live site. Emails link here whatever environment built them. */
export const PROD_URL = "https://goodprompts.bot";

export const SITE_URL = process.env.NODE_ENV === "production" ? PROD_URL : "http://localhost:3000";

export const SITE_DESCRIPTION =
  "Good one-shot prompts for Claude Code, Codex and other coding agents, from viral X.com posts and ranked by likes. For when you got tokens to burn.";

/** Feed links, repeated wherever a page sets its own `alternates`. */
export const FEED_TYPES = {
  "application/rss+xml": "/feed.xml",
  "application/feed+json": "/feed.json",
};

export const promptPath = (id: string) => `/prompts/${id}`;
/** Redirects to a random prompt. */
export const LUCKY_PATH = "/lucky";
export const absolute = (path: string) => new URL(path, SITE_URL).toString();

/** "@handle" -> profile URL on X, when the author is an X handle. */
export function authorUrl(author: string | null): string | null {
  return author?.startsWith("@") ? `https://x.com/${author.slice(1)}` : null;
}

export function scopeLabel(p: Pick<Prompt, "scope">) {
  return p.scope === "machine" ? "runs on your machine" : "runs in a repo";
}

/** "2026-11-12" -> "12 November 2026", fixed to UTC so builds are stable. */
export function formatDate(iso: string) {
  return new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

/** Latest `added_on` across the collection. */
export function lastUpdated(prompts: Pick<Prompt, "added_on">[]) {
  // ISO dates sort as strings.
  return (
    prompts
      .map((p) => p.added_on)
      .toSorted((a, b) => a.localeCompare(b))
      .at(-1) ?? ""
  );
}
