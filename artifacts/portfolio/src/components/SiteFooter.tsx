import { Link } from "wouter";
import "./site-chrome.css";

/** Kept in pieces so the address never appears in the served HTML. Harvesters
 *  parse static markup and do not run scripts, which is most of the protection
 *  a mailto link can realistically get. */
const mailParts = ["katerina.unzhakova", "gmail", "com"];

function openMail() {
  window.location.href = `mailto:${mailParts[0]}@${mailParts[1]}.${mailParts[2]}`;
}

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <Link href="/about" className="site-footer__item">
        About
      </Link>
      <span className="site-footer__rule" aria-hidden="true">
        —
      </span>
      <Link href="/artist-statement" className="site-footer__item">
        Artist Statement
      </Link>
      <span className="site-footer__rule" aria-hidden="true">
        —
      </span>
      <button type="button" className="site-footer__item" onClick={openMail}>
        Email
      </button>
      <span className="site-footer__rule" aria-hidden="true">
        —
      </span>
      <a
        href="https://instagram.com/k_unzhakova"
        target="_blank"
        rel="noopener noreferrer"
        className="site-footer__item"
      >
        @k_unzhakova
      </a>
    </footer>
  );
}
