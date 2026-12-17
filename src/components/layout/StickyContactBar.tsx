"use client";

import { Phone } from "lucide-react";
import { useEffect, useState } from "react";

import { buttonClasses } from "@/components/ui/Button";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { contact } from "@/content/site";

/**
 * Bottom contact bar. Appears once the hero has scrolled away and hides again while the
 * contact form or footer is on screen, so it never covers form fields or the on-screen keyboard.
 */
export function StickyContactBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const ids = ["top", "contact", "site-footer"];
    const targets = ids.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    const onScreen = new Map<string, boolean>();
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => onScreen.set(entry.target.id, entry.isIntersecting));
      setVisible(!ids.some((id) => onScreen.get(id) ?? id === "top"));
    });
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  return (
    <div
      inert={!visible}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-line bg-white/97 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-3 shadow-[0_-10px_30px_-20px_rgb(8_59_74/0.5)] transition-[translate,opacity] duration-300 ${
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <div className="container-x flex items-center gap-2.5">
        <a href="#contact" className={buttonClasses({ className: "min-w-0 flex-1 px-3" })}>
          Request a Callback
        </a>
        <a
          href={contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp (opens WhatsApp)"
          className={buttonClasses({ variant: "secondary", className: "w-12 shrink-0 px-0!" })}
        >
          <WhatsAppIcon className="size-[1.375rem]" />
        </a>
        <a
          href={contact.phoneHref}
          aria-label={`Call ${contact.phoneDisplay}`}
          className={buttonClasses({ variant: "secondary", className: "w-12 shrink-0 px-0!" })}
        >
          <Phone className="size-5" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
