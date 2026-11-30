import { useEffect, useMemo, useState, type CSSProperties } from "react";
import { Toaster, toast } from "sonner";
import { Hero } from "./components/Hero";
import { Navbar } from "./components/Navbar";
import { fill, pickLang, strings } from "./i18n";
import { latestRelease, markSeen, seenRelease, type Release } from "./release";

const TOAST_DELAY_MS = 1400;

function App() {
  const lang = useMemo(
    () => pickLang(new URLSearchParams(location.search).get("lang"), navigator.languages || [navigator.language]),
    []
  );
  const t = strings(lang);
  const [release, setRelease] = useState<Release | null | undefined>(undefined);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.description);
  }, [lang, t.description]);

  useEffect(() => {
    let alive = true;
    latestRelease()
      .then((r) => alive && setRelease(r))
      .catch(() => alive && setRelease(null));
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    if (!release || seenRelease(release.tag)) return;
    const timer = window.setTimeout(() => {
      toast(fill(t.toastTitle, { name: `JD CONTROL ${release.version}` }), {
        id: `release-${release.tag}`,
        description: t.toastBody,
        duration: 9000,
        action: {
          label: t.toastAction,
          onClick: () => {
            markSeen(release.tag);
            window.open(release.url, "_blank", "noopener");
          },
        },
        onDismiss: () => markSeen(release.tag),
        onAutoClose: () => markSeen(release.tag),
      });
    }, TOAST_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [release, t]);

  const versionLine =
    release === undefined
      ? t.versionPending
      : release
        ? fill(t.version, { v: release.version })
        : t.versionMissing;

  return (
    <>
      <Navbar docs={t.docs} navLabel={t.navLabel} />
      <Hero text={{ pitch: t.pitch, download: t.download, repository: t.repository, versionLine }} />
      <Toaster
        theme="dark"
        position="bottom-right"
        offset={24}
        style={
          {
            "--normal-bg": "hsl(240 8% 8%)",
            "--normal-border": "hsl(240 7% 17%)",
            "--normal-text": "hsl(240 12% 94%)",
            "--border-radius": "14px",
          } as CSSProperties
        }
        toastOptions={{
          classNames: {
            toast: "!font-sans !gap-3 !px-4 !py-4 !shadow-[0_12px_32px_-12px_rgba(0,0,0,0.7)]",
            title: "!text-[14px] !font-semibold",
            description: "!text-[13px] !text-muted-foreground",
            actionButton:
              "!h-8 !rounded-lg !bg-primary !px-3 !text-[13px] !font-semibold !text-primary-foreground hover:!bg-primary-hover",
          },
        }}
      />
    </>
  );
}

export default App;
