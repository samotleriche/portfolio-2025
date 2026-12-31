import Link from "next/link";
import { site } from "@/lib/site";

const links = [
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/blog", label: "Writing" },
  { href: "/experiments", label: "Lab" },
  { href: "/now", label: "Current" },
];

export default function Footer() {
  return (
    <footer className="relative z-1">
      <div className="w-section flex flex-col gap-10 py-12 md:flex-row md:items-end md:justify-between">
        <div className="max-w-sm">
          <p className="text-sm leading-relaxed text-muted">
            {site.name}. {site.role}, {site.location}.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="link-draw text-muted"
            >
              {link.label}
            </Link>
          ))}
          <a
            href={site.github}
            target="_blank"
            rel="noreferrer"
            className="link-draw text-muted"
          >
            GitHub
          </a>
          <a
            href={site.linkedin}
            target="_blank"
            rel="noreferrer"
            className="link-draw text-muted"
          >
            LinkedIn
          </a>
          <a
            href={site.resume}
            download="Tomas-Leriche-Resume.pdf"
            className="link-draw text-muted"
          >
            Resume
          </a>
          <a
            href={`mailto:${site.email}`}
            className="link-draw text-muted"
          >
            Email
          </a>
          <a
            href="/feed.xml"
            className="link-draw text-muted"
          >
            RSS
          </a>
        </div>
      </div>
      <div className="w-section pb-6 text-sm text-faint">
        © {new Date().getFullYear()} {site.name}
      </div>
    </footer>
  );
}
