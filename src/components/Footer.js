import Link from "next/link";
import { site } from "@/data/config";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-ink-700/70 py-12">
      <div className="container-content flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="text-center sm:text-left">
          <Link href="/" className="font-mono text-sm text-white">
            <span className="text-accent">{"</>"}</span> {site.shortName}
          </Link>
          <p className="mt-1 text-xs text-neutral-500">
            {site.title} · {site.locationShort}
          </p>
        </div>

        <SocialLinks />

        <p className="text-xs text-neutral-600">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
