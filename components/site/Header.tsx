"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ds/Button";
import { IconButton } from "@/components/ds/IconButton";
import { NAV, SITE_NAME } from "@/data/site";
import { useTheme } from "./ThemeProvider";

export function Header() {
  const pathname = usePathname();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function closeOutside(event: Event) {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    }
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        header.current?.querySelector<HTMLButtonElement>("[aria-expanded]")?.focus();
      }
    }
    document.addEventListener("keydown", closeOnEscape);
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("focusin", closeOutside);
    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("focusin", closeOutside);
    };
  }, [open]);

  function current(href: string) {
    if (pathname === href) return "page";
    if (pathname.startsWith(href + "/")) return "location";
  }

  return (
    <header className="hdr" ref={header}>
      <div className="wrap hdr__in">
        <Link className="hdr__mark" href="/" onClick={() => setOpen(false)}>
          {SITE_NAME}
        </Link>
        <nav className="hdr__nav" aria-label="Primary">
          {NAV.filter((n) => n.href !== "/" && n.href !== "/contact").map((n) => (
            <Link key={n.href} href={n.href} aria-current={current(n.href)}>
              {n.label}
            </Link>
          ))}
        </nav>
        <div className="hdr__right">
          <IconButton
            icon={theme === "dark" ? "sun" : "moon"}
            label={theme === "dark" ? "Light mode" : "Dark mode"}
            onClick={toggle}
          />
          <Button className="hdr__cta" size="sm" href="/contact" aria-current={current("/contact")}>
            Get in touch
          </Button>
          <IconButton
            className="hdr__burger"
            icon={open ? "x" : "menu"}
            label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          />
        </div>
      </div>
      <nav className="mnav" id="mobile-nav" aria-label="Mobile" hidden={!open}>
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} aria-current={current(n.href)} onClick={() => setOpen(false)}>
            {n.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
