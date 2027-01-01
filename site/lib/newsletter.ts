import type { Prompt } from "@/lib/prompts";

/** One prompt as the email shows it. */
export type Entry = {
  id: string;
  title: string;
  category: string;
  use_when: string;
  prompt: string;
  author: string | null;
  /** Likes on the source post; null when metrics.json has none. */
  likes: number | null;
};

export type Issue = {
  /** ISO date the issue is built for; the windows below end on it. */
  date: string;
  /** Added in the last 7 days, most liked first. */
  fresh: Entry[];
  /** How many more new prompts there were than `fresh` shows. */
  moreFresh: number;
  /** Most liked of those added in the last 30 days, one per source post, none repeated from `fresh`. */
  top: Entry[];
};

const DAY = 86_400_000;
const MAX_FRESH = 8;
const MAX_TOP = 5;

/** ISO date `days` before `iso`. */
function daysBefore(iso: string, days: number) {
  return new Date(Date.parse(`${iso}T00:00:00Z`) - days * DAY).toISOString().slice(0, 10);
}

/**
 * Chooses what goes in the issue dated `date`. metrics.json holds running
 * totals, not weekly gains, so "top of the month" means the most liked
 * prompts among those added in the last 30 days.
 */
export function buildIssue(prompts: Prompt[], likesFor: (p: Prompt) => number | null, date: string): Issue {
  const byLikes = (a: Entry, b: Entry) => (b.likes ?? -1) - (a.likes ?? -1);
  const within = (days: number) => {
    const from = daysBefore(date, days);
    // ISO dates compare as strings. `from` itself is outside the window.
    return prompts.filter((p) => p.added_on > from && p.added_on <= date);
  };
  const entry = (p: Prompt): Entry => ({
    id: p.id,
    title: p.title,
    category: p.category,
    use_when: p.use_when,
    prompt: p.prompt,
    author: p.source.author,
    likes: likesFor(p),
  });

  const allFresh = within(7).map(entry).sort(byLikes);
  const fresh = allFresh.slice(0, MAX_FRESH);
  const shown = new Set(fresh.map((e) => e.id));

  // A thread that holds four prompts would otherwise take four of the five places.
  const seenPosts = new Set<string>();
  const top: Entry[] = [];
  for (const p of within(30).sort((a, b) => byLikes(entry(a), entry(b)))) {
    const post = p.source.url ?? p.id;
    if (seenPosts.has(post)) {
      continue;
    }
    seenPosts.add(post);
    if (!shown.has(p.id) && top.length < MAX_TOP) {
      top.push(entry(p));
    }
  }

  return { date, fresh, moreFresh: allFresh.length - fresh.length, top };
}
