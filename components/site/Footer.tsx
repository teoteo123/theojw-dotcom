import Link from "next/link";
import { CONTACT, SITE_NAME } from "@/data/site";

export function Footer() {
  return (
    <footer className="ftr">
      <div className="wrap ftr__in">
        <Link className="hdr__mark" href="/">{SITE_NAME}</Link>
        <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        <a href={CONTACT.linkedin}>LinkedIn</a>
        <a href={CONTACT.github}>GitHub</a>
      </div>
    </footer>
  );
}
