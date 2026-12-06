import Link from "next/link";
import { INSTAGRAM_URL, NAV, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">{SITE_NAME}</p>
        <ul className="footer__links">
          {NAV.slice(1).map((item) => (
            <li key={item.href}>
              <Link href={item.href}>{item.label}</Link>
            </li>
          ))}
          <li>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer">
              Instagram
            </a>
          </li>
        </ul>
        <p className="footer__copy">&copy; 2024 {SITE_NAME}</p>
      </div>
    </footer>
  );
}
