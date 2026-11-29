import Link from "next/link";
import { PROFILE } from "../data/portfolio";
import { ArrowUpRightIcon } from "./icons";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-left">
        <span className="footer-brand">{PROFILE.brand}</span>
        <p>© 2026 {PROFILE.name}. Built with Next.js &amp; TypeScript.</p>
      </div>

      <div className="footer-links">
        <Link href="/#projects">Projects</Link>
        <a href={PROFILE.resumePath} target="_blank" rel="noopener noreferrer">
          Resume <ArrowUpRightIcon className="icon-xs inline-icon" />
        </a>
        <a href={PROFILE.github} target="_blank" rel="noopener noreferrer">
          GitHub <ArrowUpRightIcon className="icon-xs inline-icon" />
        </a>
        <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn <ArrowUpRightIcon className="icon-xs inline-icon" />
        </a>
      </div>
    </footer>
  );
}
