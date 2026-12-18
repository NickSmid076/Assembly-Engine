"use client";

import Link from "next/link";
import { useState } from "react";
import { sendContact } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { pill } from "@/lib/use-stage";
import { Field, FormError, Honeypot, Optional } from "./field";
import { useFormAction } from "./use-form-action";

const TOPICS = [
  [
    "A service",
    "Tell us which task or document you have in mind. A rough description is enough.",
  ],
  [
    "The free scan",
    "You can also request the scan directly. It takes two minutes and you pick a time yourself.",
  ],
  [
    "Something else",
    "Press, students, a talk, or just a question about AI at the office. All fine.",
  ],
];

export function ContactForm() {
  const { state, submit, pending, root } = useFormAction(sendContact);
  const [topic, setTopic] = useState(0);
  return (
    <div ref={root} className="window rounded-lg p-8 max-sm:p-5">
      {state.ok ? (
        <div className="in flex flex-col gap-3.5 min-h-80 justify-center">
          <span className="text-[15px] font-bold text-success">
            Message sent
          </span>
          <h2
            data-done
            tabIndex={-1}
            className="text-[30px] leading-tight font-medium tracking-[-0.035em] outline-none"
          >
            Thank you. Nick will read it himself.
          </h2>
          <p className="text-[17px] leading-[1.55] text-ink-600">
            You get a reply within one working day, from a real address you can
            answer.
          </p>
        </div>
      ) : (
        <form action={submit} noValidate className="flex flex-col gap-4.5">
          <div className="flex flex-col gap-2.5">
            <span className="text-[15px] font-semibold" id="topic-l">
              What is it about?
            </span>
            <div
              className="flex gap-2 flex-wrap"
              role="group"
              aria-labelledby="topic-l"
            >
              {TOPICS.map(([label], i) => {
                const p = pill(i === topic, "light");
                return (
                  <button
                    key={label}
                    type="button"
                    className="tab min-h-11 px-4 rounded-md border font-semibold text-[15px]"
                    style={{
                      borderColor: p.border,
                      backgroundColor: p.bg,
                      color: p.fg,
                    }}
                    onClick={() => setTopic(i)}
                    aria-pressed={p.pressed}
                  >
                    {label}
                  </button>
                );
              })}
            </div>
            <span className="text-[15px] leading-[1.5] text-ink-700 bg-ink-50 rounded-md px-3.5 py-3">
              {TOPICS[topic][1]}
            </span>
            <input type="hidden" name="topic" value={TOPICS[topic][0]} />
          </div>
          <Field
            state={state}
            id="c-name"
            name="name"
            label="Your name"
            placeholder="Marit de Vries"
            autoComplete="name"
            required
          />
          <Field
            state={state}
            id="c-mail"
            name="email"
            type="email"
            label="Work email"
            placeholder="marit@firm.nl"
            autoComplete="email"
            required
          />
          <Field
            state={state}
            id="c-firm"
            name="firm"
            label={
              <>
                Firm <Optional />
              </>
            }
            placeholder="Firm name"
            autoComplete="organization"
          />
          <Field
            state={state}
            id="c-msg"
            name="message"
            as="textarea"
            label="Your question"
            placeholder="A few sentences is plenty"
            hint="Please do not include client data or passwords."
            required
          />
          <Honeypot />
          <FormError>{state.error}</FormError>
          <Button type="submit" size="lg" disabled={pending}>
            {pending ? "Sending…" : "Send message"}
          </Button>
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
