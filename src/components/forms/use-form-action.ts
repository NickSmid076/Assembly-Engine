import { useActionState, useEffect, useRef } from "react";
import type { FormState } from "@/app/actions";

/** Runs a form action, then moves focus to the first wrong field or to the success message. */
export function useFormAction(
  action: (s: FormState, f: FormData) => Promise<FormState>,
) {
  const [state, submit, pending] = useActionState(action, {});
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (state.ok)
      root.current?.querySelector<HTMLElement>("[data-done]")?.focus();
    else if (state.errors)
      root.current?.querySelector<HTMLElement>("[aria-invalid]")?.focus();
  }, [state]);
  return { state, submit, pending, root };
}
