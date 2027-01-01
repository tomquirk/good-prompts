import type { Metadata } from "next";
import Link from "next/link";
import { LuckyRedirect } from "@/components/lucky-redirect";
import { MascotArt } from "@/components/mascot-art";
import { SiteFooter, SiteHeader } from "@/components/site-chrome";
import { getPrompts } from "@/lib/prompts";
import { LUCKY_PATH, promptPath } from "@/lib/site";

export const metadata: Metadata = {
  title: "I'm feeling lucky",
  description: "Jump to a random prompt from the collection.",
  alternates: { canonical: LUCKY_PATH },
  // A redirect, not content: keep it out of search results.
  robots: { index: false, follow: true },
};

/**
 * The site is a static export, so there is no server to answer with a 302.
 * The page ships the list of ids and the browser picks one.
 */
export default function Lucky() {
  const paths = getPrompts().map((p) => promptPath(p.id));

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SiteHeader />
      <main className="flex flex-col items-center py-24 text-center sm:py-32">
        <MascotArt className="w-16" />
        <h1 className="mt-5 text-2xl font-medium tracking-tight sm:text-3xl">Picking a prompt…</h1>
        <p className="mt-3 max-w-md text-sm text-pretty text-muted-foreground">
          Nothing happening?{" "}
          <Link href="/#prompts" className="text-burn underline-offset-4 hover:underline">
            Browse all {paths.length} prompts
          </Link>
          .
        </p>
        <LuckyRedirect paths={paths} />
      </main>
      <SiteFooter />
    </div>
  );
}
