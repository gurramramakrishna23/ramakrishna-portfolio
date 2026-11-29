"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, PROFILE } from "../data/portfolio";
import { ArrowUpRightIcon, CloseIcon, MenuIcon } from "./icons";

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <nav className="navbar" aria-label="Primary Navigation">
        <Link href="/" className="brand-mark" onClick={() => setMenuOpen(false)}>
          <span className="brand-dot" aria-hidden="true" />
          <span>{PROFILE.brand}</span>
        </Link>

        <div className="nav-links">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="nav-link">
              {item.label}
            </Link>
          ))}
        </div>

        <div className="nav-actions">
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="nav-resume"
          >
            <span>Resume</span>
            <ArrowUpRightIcon className="icon-xs" />
          </a>

          <button
            type="button"
            className="mobile-menu-toggle"
            aria-expanded={menuOpen}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <CloseIcon className="icon-sm" /> : <MenuIcon className="icon-sm" />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="mobile-drawer" role="dialog" aria-label="Mobile Navigation">
          <div className="mobile-drawer-links">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="mobile-drawer-link"
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <a
            href={PROFILE.resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary mobile-drawer-resume"
            onClick={() => setMenuOpen(false)}
          >
            <span>Open Resume PDF</span>
            <ArrowUpRightIcon className="icon-xs" />
          </a>
        </div>
      )}
    </header>
  );
}
