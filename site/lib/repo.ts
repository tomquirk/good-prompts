// Kept apart from lib/prompts.ts, which is server-only, so the newsletter script can import these.
export const REPO_URL = "https://github.com/tomquirk/good-prompts";
// The daily-prompt skill's listing on skills.sh, Vercel's agent skills directory.
export const SKILLS_SH_URL = "https://skills.sh/tomquirk/good-prompts/daily-prompt";
// Opens prompts.json in GitHub's web editor, which forks and starts a PR.
export const EDIT_URL = `${REPO_URL}/edit/main/prompts.json`;
