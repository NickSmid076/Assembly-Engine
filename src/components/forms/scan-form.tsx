"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { requestScan } from "@/app/actions";
import { Button, ButtonLink } from "@/components/ui/button";
import { SITE } from "@/lib/site";
import { Field, FormError, Honeypot, Optional } from "./field";
import { useFormAction } from "./use-form-action";

export function ScanForm() {
  const { state, submit, pending, root } = useFormAction(requestScan);
  const booking = new URLSearchParams({
    name: state.values?.name ?? "",
    email: state.values?.email ?? "",
  });
  return (
    <div ref={root} className="window rounded-lg p-8 max-sm:p-5">
      {state.ok ? (
        <div className="in flex flex-col gap-4 min-h-70 justify-center">
          <span className="text-[15px] font-bold text-success">
            Request received
          </span>
          <h2
            data-done
            tabIndex={-1}
            className="text-[30px] leading-tight font-medium tracking-[-0.035em] outline-none"
          >
            Pick a time for the call
          </h2>
          <p className="text-[17px] leading-[1.55] text-ink-600">
            The calendar opens on Cal.com. You get an invite with a video link.
          </p>
          <ButtonLink
            size="lg"
            className="self-start"
            href={`${SITE.calUrl}?${booking}`}
            target="_blank"
            rel="noreferrer"
          >
            Open the calendar
            <ArrowRight aria-hidden size={18} />
          </ButtonLink>
        </div>
      ) : (
        <form action={submit} noValidate className="flex flex-col gap-4.5">
          <h2 className="text-[26px] leading-tight font-medium tracking-[-0.035em]">
            Request your scan
          </h2>
          <Field
            state={state}
            id="sc-name"
            name="name"
            label="Your name"
            placeholder="Marit de Vries"
            autoComplete="name"
            required
          />
          <Field
            state={state}
            id="sc-mail"
            name="email"
            type="email"
            label="Work email"
            placeholder="marit@firm.nl"
            autoComplete="email"
            required
          />
          <Field
            state={state}
            id="sc-firm"
            name="firm"
            label="Firm"
            placeholder="Firm name"
            autoComplete="organization"
            required
          />
          <Field
            state={state}
            id="sc-size"
            name="size"
            as="select"
            label="People at the firm"
            key={state.values?.size}
          >
            <option>1 to 4</option>
            <option>5 to 19</option>
            <option>20 to 49</option>
            <option>50 or more</option>
          </Field>
          <Field
            state={state}
            id="sc-task"
            name="task"
            as="textarea"
            label={
              <>
                What costs your office the most time? <Optional />
              </>
            }
            placeholder="For example: chasing clients for documents"
            hint="One sentence is enough. Please leave out client names."
          />
          <Honeypot />
          <FormError>{state.error}</FormError>
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Sending…" : "Request the free scan"}
          </Button>
          <span className="text-[14px] leading-[1.5] text-ink-600">
            Next you pick a time for the call. No client data needed, and no
            access to your systems.
          </span>
          <p className="text-[14px] leading-[1.5] text-ink-600">
            Read on the{" "}
            <Link
              href="/privacy"
              className="text-signal underline underline-offset-2"
            >
              privacy page
            </Link>{" "}
            what happens to your details.
          </p>
        </form>
      )}
    </div>
  );
}
