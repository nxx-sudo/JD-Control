import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { BookOpen } from "lucide-react";
import type { ComponentType } from "react";
import { buttonVariants } from "./ui/button";
import { DiscordMenu } from "./DiscordMenu";
import { DISCORD_URL, DOCS_URL, LEGACY_DISCORD_URL, REPO_URL } from "@/release";

type Link = {
  href: string;
  label: string;
  Icon: ComponentType<{ className?: string }>;
};

export type NavText = {
  docs: string;
  navLabel: string;
  discordMenu: string;
  discordCurrent: string;
  discordLegacy: string;
};

export const Navbar = ({ text }: { text: NavText }) => {
  const links: Link[] = [
    { href: REPO_URL, label: "GitHub", Icon: GitHubLogoIcon },
    { href: DOCS_URL, label: text.docs, Icon: BookOpen },
  ];

  return (
    <header className="sticky top-0 z-40 w-full border-b border-border/70 bg-background/90 backdrop-blur-md">
      <div className="container flex h-16 items-center justify-between gap-4">
        <a href="./" className="rounded-md font-jd text-[22px] font-bold leading-none tracking-[0.02em] text-foreground">
          JD CONTROL
        </a>

        <nav aria-label={text.navLabel} className="flex items-center gap-1">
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
          <DiscordMenu
            label="Discord"
            menuLabel={text.discordMenu}
            servers={[
              { href: DISCORD_URL, name: "URIM Y TUMIM", note: text.discordCurrent },
              { href: LEGACY_DISCORD_URL, name: "Legacy", note: text.discordLegacy },
            ]}
          />
        </nav>
      </div>
    </header>
  );
};
