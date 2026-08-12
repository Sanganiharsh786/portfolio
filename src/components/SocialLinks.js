import { site } from "@/data/config";
import { GitHubIcon, LinkedInIcon, UpworkIcon, MailIcon } from "./Icons";

const links = [
  { key: "github", label: "GitHub", href: site.socials.github, Icon: GitHubIcon },
  { key: "linkedin", label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
  { key: "upwork", label: "Upwork", href: site.socials.upwork, Icon: UpworkIcon },
  { key: "email", label: "Email", href: site.socials.email, Icon: MailIcon },
];

export default function SocialLinks({ className = "" }) {
  return (
    <div className={`flex items-center gap-2 ${className}`}>
      {links.map(({ key, label, href, Icon }) => {
        const external = href.startsWith("http");
        return (
          <a
            key={key}
            href={href}
            aria-label={label}
            title={label}
            {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-ink-700 text-neutral-400 transition-colors duration-200 hover:border-neutral-500 hover:text-white"
          >
            <Icon className="h-[18px] w-[18px]" />
          </a>
        );
      })}
    </div>
  );
}
