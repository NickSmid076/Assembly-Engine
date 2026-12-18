import type { ComponentProps, ReactNode } from "react";
import type { FormState } from "@/app/actions";

type Common = {
  id: string;
  name: string;
  label: ReactNode;
  hint?: string;
  state: FormState;
};
type Props = Common &
  (
    | ({ as?: "input" } & ComponentProps<"input">)
    | ({ as: "textarea" } & ComponentProps<"textarea">)
    | ({ as: "select" } & ComponentProps<"select">)
  );

/** Label, control, hint and error, wired together for screen readers. */
export function Field({
  id,
  name,
  label,
  hint,
  state,
  as: Tag = "input",
  ...props
}: Props) {
  const error = state.errors?.[name]?.[0];
  const described = [hint && `${id}-hint`, error && `${id}-error`]
    .filter(Boolean)
    .join(" ");
  const Control = Tag as "input";
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[15px] font-semibold" htmlFor={id}>
        {label}
      </label>
      <Control
        className="field"
        id={id}
        name={name}
        defaultValue={state.values?.[name]}
        spellCheck={
          "type" in props && props.type === "email" ? false : undefined
        }
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        {...(props as ComponentProps<"input">)}
      />
      {error && (
        <span
          id={`${id}-error`}
          className="text-[14px] font-semibold text-danger"
        >
          {error}
        </span>
      )}
      {hint && (
        <span id={`${id}-hint`} className="text-[14px] text-ink-600">
          {hint}
        </span>
      )}
    </div>
  );
}

export const Optional = () => (
  <span className="font-normal text-ink-600">(optional)</span>
);

export function Honeypot() {
  return (
    <div className="hidden" aria-hidden="true">
      <input name="website" tabIndex={-1} autoComplete="off" />
    </div>
  );
}

export function FormError({ children }: { children?: string }) {
  return (
    <div role="alert">
      {children && (
        <p className="rounded-md bg-danger-soft px-3.5 py-3 text-[15px] font-semibold text-danger">
          {children}
        </p>
      )}
    </div>
  );
}
