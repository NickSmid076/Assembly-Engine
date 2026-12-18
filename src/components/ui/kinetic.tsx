import { Children, isValidElement, type ReactNode } from "react";

/**
 * Splits heading text into words that build up one after another: on load in an
 * h1, with the scroll in an h2 (see `.words` in globals.css). Inline spans keep
 * their colour. Other elements, such as the full-stop module, pass through.
 */
export function Words({ children }: { children: ReactNode }) {
  let i = 0;
  const walk = (node: ReactNode): ReactNode =>
    Children.map(node, (child) => {
      if (typeof child === "string")
        return child.split(/(\s+)/).map((part, k) =>
          part.trim() ? (
            <span key={k} className="word" style={{ "--i": Math.min(i++, 12) }}>
              {part}
            </span>
          ) : (
            part
          ),
        );
      if (
        isValidElement<{ className?: string; children?: ReactNode }>(child) &&
        child.type === "span"
      )
        return (
          <span className={child.props.className}>
            {walk(child.props.children)}
          </span>
        );
      return child;
    });
  return walk(children);
}
