import Link from "next/link";
import { site } from "@/data/config";
import SocialLinks from "./SocialLinks";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-700/60 py-10 sm:py-12">
      <div className="container-content">
        <div className="flex flex-col items-center gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div className="text-center sm:text-left">
            <Link
              href="/#home"
              className="inline-flex items-center gap-2.5 text-sm font-semibold tracking-tight text-white"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 font-mono text-[13px] text-accent">
                HS
              </span>
              {site.name}
            </Link>
            <p className="mt-3 text-[13px] text-neutral-500">
              Software Engineer · React · Next.js · TypeScript
            </p>
          </div>

          <SocialLinks />
        </div>

        <p className="mt-8 border-t border-ink-700/60 pt-6 text-center text-xs text-neutral-600 sm:text-left">
          © {year} {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
