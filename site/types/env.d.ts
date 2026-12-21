declare namespace NodeJS {
  interface ProcessEnv {
    /** Set by Vercel: the production domain, without a scheme. */
    readonly VERCEL_PROJECT_PRODUCTION_URL?: string;
    /** Bento's public site key. Set at build time to show the newsletter signup. */
    readonly NEXT_PUBLIC_BENTO_SITE_KEY?: string;
    /** Optional, for scripts/newsletter.tsx: only subscribers with all of these tags get the email. */
    readonly BENTO_INCLUSIVE_TAGS?: string;
  }
}
