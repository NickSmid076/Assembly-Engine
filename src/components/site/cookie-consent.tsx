"use client";
// Google Analytics loads only after the visitor accepts. Until then nothing goes to Google.
import Link from "next/link";
import Script from "next/script";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { SITE } from "@/lib/site";

const KEY = "ae-consent";
const CHANGE = "ae-consent-change";
const SETTINGS_ID = "cookie-settings";
/** Without www, because Google sets its cookies on the whole domain. */
const DOMAIN = new URL(SITE.url).hostname.replace(/^www\./, "");

type Choice = "granted" | "denied" | "none";

let fallback: Choice = "none"; // Holds the choice for this visit when storage is blocked.
let reopened = false;

const readChoice = (): Choice => {
  try {
    const v = localStorage.getItem(KEY);
    return v === "granted" || v === "denied" ? v : "none";
  } catch {
    return fallback;
  }
};
const subscribe = (notify: () => void) => {
  window.addEventListener(CHANGE, notify);
  window.addEventListener("storage", notify); // A choice made in another tab.
  return () => {
    window.removeEventListener(CHANGE, notify);
    window.removeEventListener("storage", notify);
  };
};
const setOpen = (open: boolean) => {
  reopened = open;
  window.dispatchEvent(new Event(CHANGE));
};
const decide = (choice: Choice) => {
  fallback = choice;
  try {
    localStorage.setItem(KEY, choice);
  } catch {}
  const returnFocus = reopened;
  setOpen(false);
  if (returnFocus) document.getElementById(SETTINGS_ID)?.focus();
};

export function CookieSettingsButton({ className }: { className?: string }) {
  return (
    <button
      id={SETTINGS_ID}
      type="button"
      className={className}
      onClick={() => setOpen(true)}
    >
      Cookie settings
    </button>
  );
}

export function CookieConsent() {
  // Null on the server and during hydration, so the banner never flashes for someone who already chose.
  const choice = useSyncExternalStore<Choice | null>(
    subscribe,
    readChoice,
    () => null,
  );
  const again = useSyncExternalStore(
    subscribe,
    () => reopened,
    () => false,
  );

  useEffect(() => {
    if (!choice) return;
    // Google's own off switch. It also keeps localhost and preview visits out of the statistics.
    const live =
      location.hostname === DOMAIN || location.hostname.endsWith(`.${DOMAIN}`);
    Object.assign(window, {
      [`ga-disable-${SITE.gaId}`]: choice !== "granted" || !live,
    });
    if (choice === "denied")
      for (const name of ["_ga", `_ga_${SITE.gaId.slice(2)}`])
        document.cookie = `${name}=; max-age=0; path=/; domain=.${DOMAIN}`;
  }, [choice]);

  return (
    <>
      {choice === "granted" && (
        <>
          <Script id="ga-init">
            {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', '${SITE.gaId}', { allow_google_signals: false, allow_ad_personalization_signals: false });`}
          </Script>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${SITE.gaId}`}
          />
        </>
      )}
      {(choice === "none" || again) && (
        <section
          key={String(again)}
          aria-labelledby="cookie-title"
          aria-describedby="cookie-text"
          className="in fixed inset-x-4 bottom-4 z-30 rounded-lg border border-ink-100 bg-white p-5 shadow-stage sm:left-auto sm:right-6 sm:bottom-6 sm:w-100"
        >
          <p
            id="cookie-title"
            className="text-[18px] leading-[1.3] font-semibold tracking-[-0.02em]"
          >
            May we measure how the site is used?
          </p>
          <p
            id="cookie-text"
            className="mt-2 text-[14px] leading-[1.55] text-ink-600"
          >
            Google Analytics shows us which pages get read. It sets cookies, so
            we only turn it on if you agree. We don&apos;t use advertising
            cookies.{" "}
            <Link
              href="/cookies"
              className="text-signal underline underline-offset-2"
            >
              More about cookies
            </Link>
          </p>
          {/* Declining takes exactly as much effort as accepting. */}
          <div className="mt-4 grid grid-cols-2 gap-2">
            <Button
              variant="outline"
              autoFocus={again}
              onClick={() => decide("denied")}
            >
              Decline
            </Button>
            <Button variant="outline" onClick={() => decide("granted")}>
              Accept
            </Button>
          </div>
        </section>
      )}
    </>
  );
}
