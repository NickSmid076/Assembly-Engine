"use client";

import { subscribe } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { useFormAction } from "./use-form-action";
import { Honeypot } from "./field";

/** Sits on a dark ground, in the footer and on Insights. */
export function NewsletterForm({ id, label }: { id: string; label: string }) {
  const { state, submit, pending, root } = useFormAction(subscribe);
  const error = state.errors?.email?.[0] ?? state.error;
  return (
    <div ref={root} className="min-w-0 max-w-115">
      {state.ok ? (
        <p
          data-done
          tabIndex={-1}
          className="text-[15px] font-semibold text-success-dark outline-none"
        >
          Thank you. The next note comes to your inbox.
        </p>
      ) : (
        <form action={submit} noValidate className="flex flex-col gap-2.5">
          <label className="text-[15px] font-semibold" htmlFor={id}>
            {label}
          </label>
          <div className="flex gap-2 flex-wrap">
            <input
              className="min-h-11 min-w-0 flex-[1_1_160px] rounded-md border border-line-dark bg-raised px-3 text-[16px] text-on-dark placeholder:text-on-dark-muted aria-invalid:border-danger-dark"
              id={id}
              name="email"
              type="email"
              spellCheck={false}
              autoComplete="email"
              placeholder="name@firm.nl"
              defaultValue={state.values?.email}
              aria-invalid={state.errors ? true : undefined}
              aria-describedby={`${id}-note`}
              required
            />
            <Button type="submit" disabled={pending}>
              {pending ? "Sending…" : "Subscribe"}
            </Button>
          </div>
          <Honeypot />
          <div
            id={`${id}-note`}
            role="status"
            className="text-[13px] text-on-dark-muted"
          >
            {error ? (
              <span className="font-semibold text-danger-dark">{error}</span>
            ) : (
              "No spam. Unsubscribe in one click."
            )}
          </div>
        </form>
      )}
    </div>
  );
}
