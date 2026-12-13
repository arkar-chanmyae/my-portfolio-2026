"use client";

import { useEffect, useState } from "react";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";

const NAV_LINKS: { label: string; href: string; isTop?: boolean }[] = [
  { label: "Work Experience", href: "#work-experience" },
  { label: "Projects", href: "#projects" },
  // { label: "Skills", href: "#skills" },
  { label: "Tech Stack", href: "#techstack" },
  // { label: "Pricing", href: "#pricing" },
  { label: "Education", href: "#education" },
  { label: "Recommendations", href: "#recommendations" },
  { label: "Contact", href: "#contact" },
];

const NAV_STYLE = {
  backdropFilter: "blur(16px)",
  WebkitBackdropFilter: "blur(16px)",
  background: "rgba(245,244,240,0.30)",
  boxShadow:
    "0 8px 32px color-mix(in srgb, var(--ink) 8%, transparent), 0 2px 8px color-mix(in srgb, var(--ink) 6%, transparent)",
} as const;

export interface MobileNavProps {
  portfolio?: any;
}

export function MobileNav({ portfolio }: MobileNavProps) {
  const [open, setOpen] = useState(false);
  const { setTheme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const close = () => setOpen(false);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    isTop?: boolean,
  ) => {
    e.preventDefault();
    if (isTop) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    }
    close();
  };

  return (
    <div className="fixed top-4 inset-x-0 z-50 flex justify-center px-4 pointer-events-none">
      <div className="pointer-events-auto w-full max-w-4xl">
        {/* Main bar */}
        <nav
          className="flex items-center justify-between px-5 py-3 rounded-2xl border border-ink/[0.06]"
          style={NAV_STYLE}
        >
          <a
            href="#"
            onClick={(e) => handleLinkClick(e, "#", true)}
            className="font-pixel text-xs tracking-[0.25em] text-ink/70 hover:text-ink transition-colors"
          >
            Arkar
          </a>

          {/* Desktop links */}
          <div
            className="hidden md:flex items-center gap-4 lg:gap-6"
            style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href, l.isTop)}
                className="text-[11px] text-ink/60 hover:text-ink transition-colors duration-200 tracking-wide font-medium whitespace-nowrap"
              >
                {l.label.toUpperCase()}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            {/* Theme toggle */}
            <button
              onClick={() =>
                setTheme(resolvedTheme === "dark" ? "light" : "dark")
              }
              className="flex items-center justify-center w-8 h-8 rounded-lg hover:bg-ink/[0.04] transition-colors text-ink/60 hover:text-ink"
              aria-label="Toggle theme"
            >
              {mounted && resolvedTheme === "dark" ? (
                <Sun className="w-4 h-4" />
              ) : (
                <Moon className="w-4 h-4" />
              )}
            </button>

            {portfolio?.hero?.resumeFile ? (
              <a
                href={portfolio.hero.resumeFile}
                target="_blank"
                rel="noopener noreferrer"
                download
                className="text-[11px] px-4 py-2 rounded-xl border border-ink/10 text-ink/60 hover:text-ink hover:border-ink/20 hover:bg-ink/[0.03] transition-all duration-200 tracking-wide font-medium hidden md:block whitespace-nowrap"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                DOWNLOAD CV
              </a>
            ) : (
              <button
                onClick={() =>
                  alert(
                    "CV file is not configured in the database yet. Convert your Google Drive link to direct download and set it in hero.resumeFile!",
                  )
                }
                className="text-[11px] px-4 py-2 rounded-xl border border-ink/10 text-ink/60 hover:text-ink hover:border-ink/20 hover:bg-ink/[0.03] transition-all duration-200 tracking-wide font-medium hidden md:block whitespace-nowrap"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                DOWNLOAD CV
              </button>
            )}

            {/* Burger — mobile only */}
            <button
              onClick={() => setOpen((v) => !v)}
              className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-[5px] rounded-lg hover:bg-ink/[0.04] transition-colors"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span
                className="block h-px bg-black/60 transition-all duration-300 origin-center"
                style={{
                  width: "18px",
                  transform: open ? "translateY(6px) rotate(45deg)" : "none",
                }}
              />
              <span
                className="block h-px bg-black/60 transition-all duration-300"
                style={{
                  width: "18px",
                  opacity: open ? 0 : 1,
                  transform: open ? "scaleX(0)" : "none",
                }}
              />
              <span
                className="block h-px bg-black/60 transition-all duration-300 origin-center"
                style={{
                  width: "18px",
                  transform: open ? "translateY(-6px) rotate(-45deg)" : "none",
                }}
              />
            </button>
          </div>
        </nav>

        {/* Mobile dropdown */}
        <div
          className="md:hidden mt-2 overflow-hidden transition-all duration-300 ease-in-out"
          style={{ maxHeight: open ? "440px" : "0px", opacity: open ? 1 : 0 }}
        >
          <div
            className="rounded-2xl border border-ink/[0.06] px-2 py-2 flex flex-col"
            style={NAV_STYLE}
          >
            {NAV_LINKS.map((l) => (
              <a
                key={l.label}
                href={l.href}
                onClick={(e) => handleLinkClick(e, l.href, l.isTop)}
                className="px-4 py-3 text-sm text-ink/60 hover:text-ink hover:bg-ink/[0.03] rounded-xl transition-colors tracking-wide"
                style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
              >
                {l.label}
              </a>
            ))}
            <div className="mt-1 px-2 pb-1">
              {portfolio?.hero?.resumeFile ? (
                <a
                  href={portfolio.hero.resumeFile}
                  target="_blank"
                  rel="noopener noreferrer"
                  download
                  className="block text-center text-[11px] px-4 py-2.5 rounded-xl border border-ink/10 text-ink/60 hover:text-ink hover:border-ink/20 hover:bg-ink/[0.03] transition-all duration-200 tracking-wide font-medium"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  DOWNLOAD CV
                </a>
              ) : (
                <button
                  onClick={() =>
                    alert(
                      "CV file is not configured in the database yet. Convert your Google Drive link to direct download and set it in hero.resumeFile!",
                    )
                  }
                  className="w-full text-center text-[11px] px-4 py-2.5 rounded-xl border border-ink/10 text-ink/60 hover:text-ink hover:border-ink/20 hover:bg-ink/[0.03] transition-all duration-200 tracking-wide font-medium"
                  style={{ fontFamily: "system-ui, -apple-system, sans-serif" }}
                >
                  DOWNLOAD CV
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
