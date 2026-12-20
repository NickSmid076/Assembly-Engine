"use client";

import { Window } from "@/components/ui/window";
import { useHero } from "./logic";

const SITE = "lindehof-administratie.example";
const BAR = "h-2.5 rounded-full bg-ink-100";

function Query({ children }: { children: string }) {
  return (
    <p className="rounded-full border border-ink-200 px-5 py-2.5 text-[15px]">
      {children}
    </p>
  );
}

function Result({ ad }: { ad?: boolean }) {
  return (
    <div className="flex flex-col gap-1 rounded-md border-[1.5px] border-success bg-white p-4">
      <span className="text-[13px] text-ink-600">
        {ad && <b className="mr-2 font-semibold text-ink">Sponsored</b>}
        {SITE} › freelancers
      </span>
      <span className="text-[18px] leading-[1.3] font-semibold tracking-[-0.015em] text-signal">
        {ad
          ? "Bookkeeper in Breda, fixed price per month"
          : "Bookkeeping for freelancers in Breda"}
      </span>
      <span className="text-[15px] leading-[1.45] text-ink-600">
        A fixed monthly price, your VAT return on time and one contact person.
        See what it costs.
      </span>
    </div>
  );
}

function Others() {
  return (
    <div aria-hidden="true" className="flex flex-col gap-2.5 px-4 py-2">
      <span className={`${BAR} w-1/3`} />
      <span className={`${BAR} w-3/4`} />
      <span className={`${BAR} w-1/2`} />
    </div>
  );
}

export function HeroStage() {
  const v = useHero();
  return (
    <Window v={v} title="Where your next client looks">
      <div className="grid gap-x-12 gap-y-6 lg:grid-cols-[1fr_1.5fr]">
        <div className="flex flex-col" role="group" aria-label="Choose a place">
          {v.tabs.map((t) => (
            <button
              key={t.label}
              type="button"
              onClick={t.pick}
              aria-pressed={t.pressed}
              className="tab relative flex min-h-18 flex-1 cursor-pointer flex-col justify-center gap-0.5 border-t border-ink-200 py-3 text-left text-ink-600 hover:text-ink aria-pressed:text-ink"
            >
              <span
                aria-hidden="true"
                className="link-fill-x absolute inset-x-0 -top-px h-0.5 bg-signal"
                data-full={t.pressed}
              />
              <span className="text-[20px] leading-[1.2] font-medium tracking-[-0.02em]">
                {t.label}
              </span>
              <span className="text-[14px] text-ink-600">{t.pkg}</span>
            </button>
          ))}
        </div>
        <div
          key={v.active}
          className="seq flex flex-col gap-3 rounded-lg bg-ink-50 p-4 sm:p-6 lg:min-h-88"
        >
          {v.active === 0 && (
            <>
              <Query>bookkeeper for freelancers breda</Query>
              <Result />
              <Others />
              <Others />
            </>
          )}
          {v.active === 1 && (
            <>
              <p className="max-w-[85%] self-end rounded-md bg-ink px-4 py-3 text-[16px] leading-[1.45] text-white">
                Which bookkeeper in Breda is good for freelancers?
              </p>
              <p className="max-w-[92%] rounded-md bg-white px-4 py-3 text-[16px] leading-[1.45]">
                Lindehof Administratie in Breda works with freelancers for a
                fixed monthly price and files the VAT return for you.
                <span className="mt-1 block text-[14px] text-ink-600">
                  Source: {SITE}/freelancers
                </span>
              </p>
              <p className="text-[14px] text-ink-600">
                The assistant names the firm because the page answers the
                question in plain words.
              </p>
            </>
          )}
          {v.active === 2 && (
            <>
              <Query>bookkeeper breda</Query>
              <Result ad />
              <dl className="mt-auto grid grid-cols-3 gap-4 border-t border-ink-200 pt-4">
                {[
                  ["€84", "spent this week"],
                  ["6", "enquiries"],
                  ["€14", "per enquiry"],
                ].map(([value, label]) => (
                  <div key={label} className="flex flex-col-reverse">
                    <dt className="text-[14px] text-ink-600">{label}</dt>
                    <dd className="text-[28px] font-medium tracking-[-0.035em]">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </>
          )}
          {v.active === 3 && (
            <>
              <div className="flex flex-col items-start gap-3 rounded-md bg-white p-5">
                <span className="text-[13px] text-ink-600">
                  {SITE}/freelancers
                </span>
                <span className="text-[26px] leading-[1.12] font-medium tracking-[-0.035em]">
                  Clear books, all year round.
                </span>
                <span className="text-[15px] leading-[1.45] text-ink-600">
                  Bookkeeping and tax returns for freelancers in Breda, from a
                  fixed price a month.
                </span>
                <span className="rounded-md bg-signal px-4 py-2 text-[15px] font-semibold text-white">
                  Request a quote
                </span>
              </div>
              <p className="rounded-md bg-success-soft px-4 py-3 text-[15px] font-medium text-success">
                Enquiry received at 09:14, and it reached the inbox.
              </p>
            </>
          )}
        </div>
      </div>
      <p className="mt-5 text-[14px] text-ink-600">
        One fictional firm in the four places a client looks. Each package works
        on one of them. Now showing: {v.pkg}.
      </p>
    </Window>
  );
}
