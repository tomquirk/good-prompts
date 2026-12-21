"use client";

import { type SyntheticEvent, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type Bento = {
  identify: (email: string) => void;
  updateFields: (fields: Record<string, string>) => void;
  track: (event: string, details?: Record<string, string>) => void;
};

let loading: Promise<Bento> | undefined;

/**
 * Loads bento.js the first time someone submits, so visitors who never sign
 * up never talk to Bento. scripts/csp.mjs allows its hosts when the key is set.
 */
function loadBento(key: string) {
  loading ??= new Promise<Bento>((resolve, reject) => {
    globalThis.addEventListener(
      "bento:ready",
      () => {
        const { bento } = globalThis as unknown as { bento?: Bento };
        if (bento) {
          resolve(bento);
        } else {
          reject(new Error("bento.js loaded without window.bento"));
        }
      },
      { once: true },
    );
    const script = document.createElement("script");
    script.src = `https://fast.bentonow.com?site_uuid=${encodeURIComponent(key)}`;
    script.async = true;
    script.onerror = () => {
      loading = undefined; // let the next submit try again
      reject(new Error("bento.js failed to load"));
    };
    document.head.append(script);
  });
  return loading;
}

/** `siteKey` is Bento's public site key, not a secret. */
export function SubscribeForm({ siteKey }: { siteKey: string }) {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<"idle" | "sending" | "done" | "failed">("idle");

  async function onSubmit(event: SyntheticEvent) {
    event.preventDefault();
    setState("sending");
    try {
      const bento = await loadBento(siteKey);
      bento.identify(email.trim());
      bento.updateFields({ newsletter: "weekly" });
      bento.track("newsletter_signup", { source: "goodprompts.bot" });
      setState("done");
    } catch {
      setState("failed");
    }
  }

  return (
    <div className="w-full max-w-md">
      <form onSubmit={onSubmit} className="flex gap-2">
        <Input
          type="email"
          name="email"
          required={true}
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="you@example.com"
          aria-label="Email address"
          disabled={state === "sending" || state === "done"}
          className="h-11 flex-1 rounded-xl bg-secondary px-4 font-mono focus-visible:border-burn focus-visible:ring-burn/25 dark:bg-secondary"
        />
        <Button
          type="submit"
          size="lg"
          disabled={state === "sending" || state === "done"}
          className="h-11 rounded-xl bg-burn px-5 font-mono text-sm text-background hover:bg-burn/90"
        >
          subscribe
        </Button>
      </form>
      <p aria-live="polite" className="mt-3 min-h-5 text-sm text-burn">
        {state === "done" && "✓ you're in. the next issue lands on Monday."}
        {state === "failed" && "That didn't go through. Check your connection or ad blocker and try again."}
      </p>
    </div>
  );
}
