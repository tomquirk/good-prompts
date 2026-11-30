declare namespace NodeJS {
  interface ProcessEnv {
    /** Overrides the site origin, e.g. "http://localhost:3000". Defaults to the production domain. */
    readonly SITE_URL?: string;
  }
}
