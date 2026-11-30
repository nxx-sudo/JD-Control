import type { CSSProperties } from "react";
import { GitHubLogoIcon } from "@radix-ui/react-icons";
import { Download } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { RELEASES_URL, REPO_URL } from "@/release";
import heroImage from "@/assets/img/hero-dance.webp";

type HeroText = {
  pitch: string;
  download: string;
  repository: string;
  versionLine: string;
  heroAlt: string;
};

export const Hero = ({ text }: { text: HeroText }) => (
  <main className="container grid min-h-[calc(100svh-4rem)] items-center gap-12 py-16 md:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] md:gap-10 lg:gap-16">
    <div className="max-w-[36rem]">
      <h1
        className="rise font-jd font-bold text-[clamp(3.5rem,7.2vw,6rem)] leading-[0.92] tracking-[0.01em] text-foreground [text-wrap:balance]"
        style={{ "--step": 0 } as CSSProperties}
      >
        JD CONTROL
      </h1>

      <p
        className="rise mt-6 max-w-[32rem] text-lg leading-relaxed text-muted-foreground md:text-xl [text-wrap:pretty]"
        style={{ "--step": 1 } as CSSProperties}
      >
        {text.pitch}
      </p>

      <div className="rise mt-10 flex flex-wrap items-start gap-3" style={{ "--step": 2 } as CSSProperties}>
        <div className="flex flex-col gap-3">
          <a
            id="download"
            href={RELEASES_URL}
            target="_blank"
            rel="noreferrer noopener"
            className={buttonVariants({ size: "lg", className: "font-semibold" })}
          >
            <Download className="h-5 w-5" strokeWidth={2.25} />
            {text.download}
          </a>
          <p aria-live="polite" className="pl-1 text-[13px] text-muted-foreground">
            {text.versionLine}
          </p>
        </div>

        <a
          href={REPO_URL}
          target="_blank"
          rel="noreferrer noopener"
          className={buttonVariants({ variant: "outline", size: "lg" })}
        >
          <GitHubLogoIcon className="h-5 w-5" />
          {text.repository}
        </a>
      </div>
    </div>

    <img
      src={heroImage}
      alt={text.heroAlt}
      width={1024}
      height={575}
      {...({ fetchpriority: "high" } as Record<string, string>)}
      className="h-auto w-full rounded-2xl border border-border/70"
      data-slot="hero-media"
    />
  </main>
);
