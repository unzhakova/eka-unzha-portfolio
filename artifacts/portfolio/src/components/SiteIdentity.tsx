import { Link } from "wouter";
import "./site-chrome.css";

/** The way home from every inner page. Doubles as the wordmark, which is why it
 *  is the only element on the site allowed to sit in the top-left corner. */
export default function SiteIdentity() {
  return (
    <Link href="/" className="site-identity">
      Eka Unzha
    </Link>
  );
}
