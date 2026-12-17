import { ArrowUpRight } from "lucide-react";

import { Logo } from "@/components/ui/Logo";
import { LogoMark } from "@/components/ui/LogoMark";
import { footerLinks } from "@/content/site";

const linkClass =
  "flex min-h-11 w-full items-center gap-1 py-1 type-body text-white/90 underline-offset-4 hover:text-white hover:underline";

export function Footer() {
  // Social profiles without a confirmed URL (currently YouTube) are not rendered as dead links.
  const social = footerLinks.social.flatMap((s) => (s.href ? [{ label: s.label, href: s.href }] : []));

  return (
    <footer id="site-footer" className="on-dark bg-brand-900 pt-14 pb-[max(2rem,env(safe-area-inset-bottom))] text-white">
      <div className="container-x">
        <Logo markClassName="size-8" className="text-white" />
        <p className="mt-8 type-h2">Better Together.</p>
        <p className="mt-2 max-w-[20rem] type-body text-white/85">
          Optimize your health with guidance that meets you where you are.
        </p>

        <div className="mt-10 grid grid-cols-2 gap-x-6 border-t border-white/15 pt-8">
          <nav aria-labelledby="footer-company">
            <h2 id="footer-company" className="mb-2 type-label text-secondary">
              Company
            </h2>
            <ul>
              {footerLinks.company.map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    className={linkClass}
                    {...(link.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  >
                    <span>
                      {link.label}
                      {"note" in link ? <span className="text-white/70"> ({link.note})</span> : null}
                    </span>
                    {link.external ? <span className="sr-only"> (opens in a new tab)</span> : null}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <nav aria-labelledby="footer-social">
            <h2 id="footer-social" className="mb-2 type-label text-secondary">
              Follow us
            </h2>
            <ul>
              {social.map((link) => (
                <li key={link.label}>
                  <a href={link.href} target="_blank" rel="noopener noreferrer" className={linkClass}>
                    {link.label}
                    <ArrowUpRight className="size-3.5 opacity-70" aria-hidden="true" />
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex items-end justify-between gap-6 border-t border-white/15 pt-6 type-caption text-white/80">
          <div className="space-y-1">
            <p>© Copyright 2026. All rights reserved.</p>
            <p>Developed by Tectra Technologies</p>
          </div>
          <LogoMark className="size-10 shrink-0 text-white/90" />
        </div>
      </div>
    </footer>
  );
}
