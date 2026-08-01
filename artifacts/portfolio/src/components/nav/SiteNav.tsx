import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "wouter";
import { categories, type CategorySlug } from "@/data/site";
import "./site-nav.css";

interface SiteNavProps {
  /** Category to mark as current. On a story page this is the story's parent —
   *  the mark is what tells the reader where they are, so no breadcrumb is
   *  needed anywhere on the site. */
  current?: CategorySlug;
  /** Extra classes for the host page. The home page passes "nav", which is what
   *  its stage geometry positions against. */
  className?: string;
}

const MOBILE_QUERY = "(max-width: 820px)";

export default function SiteNav({ current, className }: SiteNavProps) {
  const [open, setOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const overlayRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const query = window.matchMedia(MOBILE_QUERY);
    const sync = () => setIsMobile(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  // The trigger only exists below the breakpoint; leaving the overlay open while
  // the viewport grows would strand a full-screen panel with no way back.
  useEffect(() => {
    if (!isMobile) {
      setOpen(false);
    }
  }, [isMobile]);

  useEffect(() => {
    if (!open) {
      return;
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    overlayRef.current?.querySelector("a")?.focus();

    function focusables() {
      return Array.from(
        overlayRef.current?.querySelectorAll<HTMLElement>("a, button") ?? []
      );
    }

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        return;
      }
      if (event.key !== "Tab") {
        return;
      }
      const items = focusables();
      if (items.length === 0) {
        return;
      }
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = previousOverflow;
      triggerRef.current?.focus();
    };
  }, [open]);

  const rootClass = ["site-nav", className].filter(Boolean).join(" ");

  return (
    <nav className={rootClass} aria-label="Primary navigation">
      {categories.map((category) => (
        <Link
          key={category.slug}
          href={`/${category.slug}`}
          className={
            category.slug === current ? "site-nav__item is-current" : "site-nav__item"
          }
          aria-current={category.slug === current ? "page" : undefined}
        >
          {category.label}
        </Link>
      ))}

      {/* Below the breakpoint the whole column becomes one tap target: rotated
          text at this size cannot offer per-item targets anyone can hit. */}
      <button
        ref={triggerRef}
        type="button"
        className="site-nav__trigger"
        aria-label="Open menu"
        aria-expanded={open}
        aria-controls="site-nav-overlay"
        onClick={() => setOpen(true)}
      />

      {/* Portalled to the body on purpose: the home stage puts a transform on
          the menu, and a transformed ancestor makes position:fixed resolve
          against it instead of the viewport. */}
      {open &&
        createPortal(
        <div
          id="site-nav-overlay"
          ref={overlayRef}
          className="site-nav-overlay"
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
        >
          <button
            type="button"
            className="site-nav-overlay__backdrop"
            aria-label="Close menu"
            tabIndex={-1}
            onClick={() => setOpen(false)}
          />
          <div className="site-nav-overlay__panel">
            {categories.map((category) => (
              <Link
                key={category.slug}
                href={`/${category.slug}`}
                className={
                  category.slug === current
                    ? "site-nav-overlay__item is-current"
                    : "site-nav-overlay__item"
                }
                aria-current={category.slug === current ? "page" : undefined}
                onClick={() => setOpen(false)}
              >
                {category.label}
              </Link>
            ))}
          </div>
          <button
            type="button"
            className="site-nav-overlay__close"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          >
            Close
          </button>
        </div>,
          document.body
        )}
    </nav>
  );
}
