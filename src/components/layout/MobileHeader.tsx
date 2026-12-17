"use client";

import { useEffect, useRef, useState } from "react";

import menuIcon from "@/assets/icons/menu.svg";
import { Logo } from "@/components/ui/Logo";

import { MobileNavigation } from "./MobileNavigation";

/**
 * Fixed header: transparent over the hero, solid once the page scrolls.
 * The switch is driven by an IntersectionObserver on #top-sentinel (no scroll handlers).
 */
export function MobileHeader() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [solid, setSolid] = useState(false);

  useEffect(() => {
    const sentinel = document.getElementById("top-sentinel");
    if (!sentinel) return;
    const io = new IntersectionObserver(([entry]) => setSolid(!entry.isIntersecting));
    io.observe(sentinel);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setMenuOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  const openMenu = () => {
    dialogRef.current?.showModal();
    setMenuOpen(true);
  };
  const closeMenu = () => dialogRef.current?.close();

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,color] duration-300 ${
        solid
          ? "bg-white text-ink shadow-[0_1px_0_var(--color-line),0_8px_24px_-18px_rgb(8_59_74/0.45)]"
          : "on-dark bg-transparent text-white"
      }`}
    >
      {/* Figma 724:22 — 24px padding, 30px mark + 20px wordmark, two-line menu icon. Compacts to 64px once solid. */}
      <div
        className={`mx-auto flex max-w-[40rem] items-center justify-between gap-3 px-6 transition-[height] duration-300 ${
          solid ? "h-16" : "h-20"
        }`}
      >
        <a href="#top" aria-label="Elderly Wellness — back to top" className="-ml-1 inline-flex min-h-11 items-center rounded-lg px-1">
          <Logo
            className={`gap-[12.5px]! transition-colors duration-300 ${solid ? "text-brand-700" : ""}`}
            markClassName="h-[30.13px] w-[30.31px]"
            wordmarkClassName="text-[1.25rem]! leading-6! tracking-[-0.4px]! whitespace-nowrap max-[339px]:sr-only"
          />
        </a>

        <div className="flex items-center">
          <button
            type="button"
            onClick={openMenu}
            aria-haspopup="dialog"
            aria-expanded={menuOpen}
            aria-controls="site-navigation"
            className={`-mr-3 inline-flex size-12 items-center justify-center rounded-full transition-colors ${
              solid ? "hover:bg-brand-100" : "hover:bg-white/15"
            }`}
          >
            <span aria-hidden="true" className="flex h-[18px] w-6 items-center justify-center">
              {/* Design asset used as a mask so it follows the header's text colour */}
              <span
                className="block h-6 w-[18px] flex-none rotate-90 -scale-y-100 bg-current"
                style={{
                  maskImage: `url(${menuIcon.src})`,
                  WebkitMaskImage: `url(${menuIcon.src})`,
                  maskSize: "100% 100%",
                  WebkitMaskSize: "100% 100%",
                  maskRepeat: "no-repeat",
                  WebkitMaskRepeat: "no-repeat",
                }}
              />
            </span>
            <span className="sr-only">Open menu</span>
          </button>
        </div>
      </div>

      <MobileNavigation ref={dialogRef} onRequestClose={closeMenu} />
    </header>
  );
}
