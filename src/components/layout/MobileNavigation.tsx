"use client";

import { ArrowRight, Phone, X } from "lucide-react";
import { forwardRef, type MouseEvent } from "react";

import { buttonClasses } from "@/components/ui/Button";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { contact, navItems } from "@/content/site";

/** Smoothly scroll to an in-page section and move focus there (for keyboard and screen-reader users). */
export function scrollToSection(hash: string) {
  const target = document.querySelector<HTMLElement>(hash);
  if (!target) return;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  target.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  target.focus({ preventScroll: true });
  history.pushState(null, "", hash);
}

type Props = { onRequestClose: () => void };

export const MobileNavigation = forwardRef<HTMLDialogElement, Props>(function MobileNavigation(
  { onRequestClose },
  ref,
) {
  const go = (e: MouseEvent<HTMLAnchorElement>, hash: string) => {
    e.preventDefault();
    onRequestClose();
    // Wait a frame so the page is scrollable again once the dialog has closed.
    requestAnimationFrame(() => scrollToSection(hash));
  };

  return (
    <dialog ref={ref} id="site-navigation" aria-label="Site menu" className="nav-drawer">
      <div className="flex min-h-full flex-col pb-[max(1.5rem,env(safe-area-inset-bottom))]">
        <div className="container-x flex h-16 shrink-0 items-center justify-between">
          <Logo className="text-brand-700" markClassName="size-7" />
          <button
            type="button"
            onClick={onRequestClose}
            className="-mr-2 inline-flex size-12 items-center justify-center rounded-full text-ink hover:bg-brand-100"
            aria-label="Close menu"
          >
            <X className="size-6" aria-hidden="true" />
          </button>
        </div>

        <nav aria-label="Main" className="container-x mt-6">
          <ul className="border-t border-line">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a
                  href={item.href}
                  onClick={(e) => go(e, item.href)}
                  className="group flex min-h-16 items-center justify-between gap-4 py-2 type-h2 text-ink"
                >
                  {item.label}
                  <ArrowRight
                    className="size-5 text-brand-700 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="container-x mt-auto pt-10">
          <div className="rounded-card bg-brand-100 p-5">
            <p className="type-body-lg text-ink">Speak with our Chennai care team</p>
            <a
              href="#contact"
              onClick={(e) => go(e, "#contact")}
              className={buttonClasses({ className: "mt-4 w-full" })}
            >
              Start Your Journey
            </a>
            <div className="mt-3 grid grid-cols-2 gap-3">
              <a
                href={contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className={buttonClasses({ variant: "secondary", className: "px-3" })}
              >
                <WhatsAppIcon className="size-5" />
                WhatsApp
                <span className="sr-only"> (opens WhatsApp)</span>
              </a>
              <a href={contact.phoneHref} className={buttonClasses({ variant: "secondary", className: "px-3" })}>
                <Phone className="size-[1.125rem]" aria-hidden="true" />
                Call us
                <span className="sr-only"> on {contact.phoneDisplay}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </dialog>
  );
});
