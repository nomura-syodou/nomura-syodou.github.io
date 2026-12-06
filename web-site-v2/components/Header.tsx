"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { INSTAGRAM_URL, NAV, SITE_NAME } from "@/lib/site";

const isActive = (pathname: string, href: string) => {
  if (href === "/") return pathname === "/";
  // 教室紹介は 3 教室のページすべてで有効扱いにする
  if (href === "/lecture/") {
    return ["/lecture", "/tsukaguchi", "/nishikita"].some((p) =>
      pathname.startsWith(p),
    );
  }
  return pathname.startsWith(href.replace(/\/$/, ""));
};

export default function Header() {
  const pathname = usePathname() ?? "/";
  const [open, setOpen] = useState(false);

  return (
    <header className="header">
      <div className="header__inner">
        <Link href="/" className="header__title" onClick={() => setOpen(false)}>
          {SITE_NAME}
        </Link>

        <button
          type="button"
          className="menu-button"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="sr-only">メニュー</span>
          <span className="menu-button__bar" />
          <span className="menu-button__bar" />
          <span className="menu-button__bar" />
        </button>

        <nav
          id="site-nav"
          className={`nav${open ? " nav--open" : ""}`}
          aria-label="メインメニュー"
        >
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="nav__link"
              aria-current={isActive(pathname, item.href) ? "page" : undefined}
              onClick={() => setOpen(false)}
            >
              {item.label}
            </Link>
          ))}
          <a
            href={INSTAGRAM_URL}
            className="nav__link"
            target="_blank"
            rel="noopener noreferrer"
          >
            Instagram
          </a>
        </nav>
      </div>
    </header>
  );
}
