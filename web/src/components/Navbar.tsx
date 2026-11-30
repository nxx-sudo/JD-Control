import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { BookOpen } from "lucide-react";
import type { ComponentType } from "react";
import { buttonVariants } from "./ui/button";
import { DiscordIcon } from "./Icons";
import { DISCORD_URL, DOCS_URL, REPO_URL } from "@/release";

type Link = {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
};

export const Navbar = ({ docs, navLabel }: { docs: string; navLabel: string }) => {
  const links: Link[] = [
    { href: REPO_URL, label: "GitHub", Icon: GitHubLogoIcon },
    { href: DOCS_URL, label: docs, Icon: BookOpen },
    { href: DISCORD_URL, label: "Discord", Icon: DiscordIcon },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="./" className="rounded-md font-jd text-[22px] font-normal leading-none tracking-[0.02em] text-foreground">
          JD CONTROL
        </a>

        <nav aria-label={navLabel} className="flex items-center gap-1">
          {links.map(({ href, label, Icon }) => (
            <a
              key={href}
              href={href}
              target="_blank"
              rel="noreferrer noopener"
              className={buttonVariants({ variant: "ghost", className: "px-3 text-[15px]" })}
            >
              <Icon className="h-[18px] w-[18px] shrink-0" />
              <span className="max-[479px]:sr-only">{label}</span>
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
};
