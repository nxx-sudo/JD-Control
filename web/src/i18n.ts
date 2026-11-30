export type Lang = "en" | "es" | "pt";

const en = {
  docs: "Docs",
  pitch:
    "Play Just Dance Legacy on your PC with your phone as the controller. Several phones, several PCs and any network, without patching the game.",
  download: "Download for Windows",
  repository: "Public repository",
  version: "Version {v} · Windows 10/11",
  versionPending: "Checking the latest version",
  versionMissing: "Every version is on the releases page",
  toastTitle: "{name} is out",
  toastBody: "See what changed in this release.",
  toastAction: "What's new",
  description:
    "Phone controller for Just Dance Legacy on PC. Several phones, several PCs and any network, without patching the game.",
  navLabel: "Links",
  discordMenu: "Discord servers",
  discordCurrent: "Current server",
  discordLegacy: "Legacy server",
  heroAlt: "Two players dancing in Just Dance, both scoring Perfect",
};

type Strings = typeof en;

const es: Strings = {
  docs: "Docs",
  pitch:
    "Juega Just Dance Legacy en tu PC con el móvil como control. Varios móviles, varias PCs y cualquier red, sin parchear el juego.",
  download: "Descargar para Windows",
  repository: "Repositorio público",
  version: "Versión {v} · Windows 10/11",
  versionPending: "Buscando la última versión",
  versionMissing: "Todas las versiones están en la página de releases",
  toastTitle: "Ya salió {name}",
  toastBody: "Mira qué cambió en esta versión.",
  toastAction: "Novedades",
  description:
    "Control de móvil para Just Dance Legacy en PC. Varios móviles, varias PCs y cualquier red, sin parchear el juego.",
  navLabel: "Enlaces",
  discordMenu: "Servidores de Discord",
  discordCurrent: "Servidor actual",
  discordLegacy: "Servidor de Legacy",
  heroAlt: "Dos jugadores bailando en Just Dance, los dos con Perfect",
};

const pt: Strings = {
  docs: "Docs",
  pitch:
    "Jogue Just Dance Legacy no PC usando o celular como controle. Vários celulares, vários PCs e qualquer rede, sem modificar o jogo.",
  download: "Baixar para Windows",
  repository: "Repositório público",
  version: "Versão {v} · Windows 10/11",
  versionPending: "Buscando a versão mais recente",
  versionMissing: "Todas as versões estão na página de releases",
  toastTitle: "{name} já saiu",
  toastBody: "Veja o que mudou nesta versão.",
  toastAction: "Novidades",
  description:
    "Controle de celular para Just Dance Legacy no PC. Vários celulares, vários PCs e qualquer rede, sem modificar o jogo.",
  navLabel: "Links",
  discordMenu: "Servidores do Discord",
  discordCurrent: "Servidor atual",
  discordLegacy: "Servidor do Legacy",
  heroAlt: "Dois jogadores dançando no Just Dance, os dois com Perfect",
};

const TABLE: Record<Lang, Strings> = { en, es, pt };

export function pickLang(asked: string | null, preferred: readonly string[]): Lang {
  for (const tag of [asked || "", ...preferred]) {
    const code = tag.toLowerCase().slice(0, 2);
    if (code === "es" || code === "pt" || code === "en") return code;
  }
  return "en";
}

export function strings(lang: Lang): Strings {
  return TABLE[lang];
}

export function fill(text: string, vars: Record<string, string>): string {
  return text.replace(/\{(\w+)\}/g, (_, key: string) => vars[key] ?? "");
}
