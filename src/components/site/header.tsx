"use client";

import { ChevronDown, Menu } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useRef, useState } from "react";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Logo } from "@/components/ui/logo";
import { cn } from "@/lib/cn";
import { NAV } from "@/lib/site";

const linkCls =
  "inline-flex min-h-11 items-center hover:text-signal aria-[current]:text-signal";
const chevronCls = "transition-transform duration-150";

const currentIn = (path: string, match: string) =>
  path === match || path.startsWith(`${match}/`) ? "true" : undefined;

/** Opens on hover with a mouse, and on click, tap, Enter or Space. */
function Dropdown({
  item,
  path,
}: {
  item: (typeof NAV)[number];
  path: string;
}) {
  const [open, setOpen] = useState(false);
  const root = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const id = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (root.current?.contains(document.activeElement))
        trigger.current?.focus();
      setOpen(false);
    };
    const onDown = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <div
      ref={root}
      className="relative"
      onPointerEnter={(e) => e.pointerType === "mouse" && setOpen(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setOpen(false)}
      onBlur={(e) => {
        if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget))
          setOpen(false);
      }}
    >
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        aria-controls={open ? id : undefined}
        aria-current={currentIn(path, item.match)}
        // Hover already opened it for a mouse, so a click must not close it again.
        onClick={(e) =>
          setOpen(
            (e.nativeEvent as PointerEvent).pointerType === "mouse" || !open,
          )
        }
        className={cn(linkCls, "gap-1", open && "text-signal")}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          size={16}
          className={cn(chevronCls, open && "rotate-180")}
        />
      </button>
      {open && (
        // The padding bridges the gap, so the pointer can travel to the panel.
        <div id={id} className="absolute top-full -left-5 pt-2">
          <ul className="flex w-max min-w-60 flex-col rounded-lg border border-ink-100 bg-white p-2 shadow-stage transition duration-150 ease-out starting:-translate-y-1 starting:opacity-0">
            {item.items?.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  aria-current={path === l.href ? "page" : undefined}
                  onClick={() => setOpen(false)}
                  className="flex min-h-11 flex-col justify-center rounded-md px-3 py-2 hover:bg-tint hover:text-signal aria-[current]:text-signal"
                >
                  {l.label}
                  {l.text && (
                    <span className="mt-0.5 text-[13px] font-normal text-ink-600">
                      {l.text}
                    </span>
                  )}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function MobileGroup({
  item,
  path,
}: {
  item: (typeof NAV)[number];
  path: string;
}) {
  return (
    <details name="mobile-nav" className="group/sub">
      <summary
        aria-current={currentIn(path, item.match)}
        className={cn(linkCls, "flex w-full justify-between")}
      >
        {item.label}
        <ChevronDown
          aria-hidden
          size={20}
          className={cn(chevronCls, "group-open/sub:rotate-180")}
        />
      </summary>
      <ul className="mb-2 flex flex-col border-l border-ink-200 pl-4 text-[16px] font-medium">
        {item.items?.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              aria-current={path === l.href ? "page" : undefined}
              className={cn(linkCls, "flex")}
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </details>
  );
}

export function Header() {
  const path = usePathname();
  const links = (Group: typeof Dropdown | typeof MobileGroup) =>
    NAV.map((n) =>
      n.items ? (
        <Group key={n.href} item={n} path={path} />
      ) : (
        <Link
          key={n.href}
          href={n.href}
          aria-current={path === n.href ? "page" : currentIn(path, n.match)}
          className={linkCls}
        >
          {n.label}
        </Link>
      ),
    );
  return (
    <header className="relative z-20 border-b border-ink-100 bg-white">
      <Container className="flex min-h-17 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label="Assembly Engine home"
          className="flex min-h-11 items-center"
        >
          <Logo />
        </Link>
        <nav
          aria-label="Main"
          className="hidden items-center gap-8 text-[15px] font-medium lg:flex"
        >
          {links(Dropdown)}
        </nav>
        <div className="flex items-center gap-2">
          <ButtonLink href="/free-ai-scan" className="max-sm:hidden">
            Free AI scan
          </ButtonLink>
          {/* Keyed on the path, so the menu closes after a click on a link. */}
          <details key={path} className="lg:hidden">
            <summary
              className="inline-flex size-11 items-center justify-center rounded-md border border-ink-400"
              aria-label="Menu"
            >
              <Menu aria-hidden size={20} />
            </summary>
            <nav
              aria-label="Main"
              className="absolute inset-x-0 top-full flex flex-col border-b border-ink-100 bg-white px-6 py-4 text-[18px] font-semibold shadow-card"
            >
              {links(MobileGroup)}
              <ButtonLink
                href="/free-ai-scan"
                size="lg"
                className="mt-3 sm:hidden"
              >
                Free AI scan
              </ButtonLink>
            </nav>
          </details>
        </div>
      </Container>
    </header>
  );
}
