export const REPO_URL = "https://github.com/nxx-sudo/JD-Control";
export const RELEASES_URL = `${REPO_URL}/releases`;
export const DOCS_URL = `${REPO_URL}#readme`;
export const DISCORD_URL = "https://discord.gg/Bd2JGhfmFJ";
export const LEGACY_DISCORD_URL = "https://discord.gg/hzRjsYK9T";

const API_URL = "https://api.github.com/repos/nxx-sudo/JD-Control/releases/latest";
const CACHE_KEY = "jdLandingRelease";
const SEEN_KEY = "jdLandingSeenRelease";
const CACHE_MS = 30 * 60 * 1000;

export type Release = {
  tag: string;
  version: string;
  url: string;
};

export function versionLabel(name: string, tag: string): string {
  const raw = (name || tag || "").replace(/[()]/g, " ").replace(/\s+/g, " ").trim();
  return raw.replace(/^v(?=\d)/i, "");
}

function readCache(): Release | null {
  try {
    const hit = JSON.parse(sessionStorage.getItem(CACHE_KEY) || "null");
    if (hit && Date.now() - hit.at < CACHE_MS && hit.release) return hit.release as Release;
  } catch {
    return null;
  }
  return null;
}

export async function latestRelease(): Promise<Release | null> {
  const cached = readCache();
  if (cached) return cached;
  const res = await fetch(API_URL, { headers: { Accept: "application/vnd.github+json" } });
  if (!res.ok) return null;
  const body = await res.json();
  if (!body || typeof body.tag_name !== "string") return null;
  const release: Release = {
    tag: body.tag_name,
    version: versionLabel(String(body.name || ""), body.tag_name),
    url: typeof body.html_url === "string" ? body.html_url : RELEASES_URL,
  };
  try {
    sessionStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), release }));
  } catch {
    return release;
  }
  return release;
}

export function seenRelease(tag: string): boolean {
  try {
    return localStorage.getItem(SEEN_KEY) === tag;
  } catch {
    return false;
  }
}

export function markSeen(tag: string): void {
  try {
    localStorage.setItem(SEEN_KEY, tag);
  } catch {
    return;
  }
}
