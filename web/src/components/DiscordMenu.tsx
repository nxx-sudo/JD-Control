import { useEffect, useId, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { buttonVariants } from "./ui/button";
import { DiscordIcon } from "./Icons";

export type DiscordServer = { href: string; name: string; note: string };

const TRIGGER = buttonVariants({ variant: "ghost", className: "px-3 text-[15px]" });

/* Sin Popover API el menu no se puede abrir: el boton queda como enlace al servidor actual. */
const canPopover = typeof HTMLElement !== "undefined" && "popover" in HTMLElement.prototype;

/** Sin anchor positioning, el menu se coloca bajo el boton, alineado a su borde derecho. */
function placeBelow(menu: HTMLElement, anchor: HTMLElement) {
  if (CSS.supports("position-area: block-end")) return;
  const a = anchor.getBoundingClientRect();
  const left = Math.max(8, Math.min(a.right - menu.offsetWidth, innerWidth - menu.offsetWidth - 8));
  menu.style.left = `${left}px`;
  menu.style.top = `${a.bottom + 8}px`;
}

/* Dos enlaces que se recorren con Tab: es navegacion, no un role="menu". El popover
   da Esc, clic fuera y la vuelta del foco al boton. */
export const DiscordMenu = ({ label, menuLabel, servers }: { label: string; menuLabel: string; servers: DiscordServer[] }) => {
  const id = useId();
  const trigger = useRef<HTMLButtonElement>(null);
  const menu = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const el = menu.current;
    if (!el) return;
    const onToggle = (e: Event) => {
      const isOpen = (e as ToggleEvent).newState === "open";
      setOpen(isOpen);
      if (isOpen && trigger.current) placeBelow(el, trigger.current);
    };
    el.addEventListener("toggle", onToggle);
    return () => el.removeEventListener("toggle", onToggle);
  }, []);

  if (!canPopover) {
    return (
      <a href={servers[0].href} target="_blank" rel="noreferrer noopener" className={TRIGGER}>
        <DiscordIcon className="h-[18px] w-[18px] shrink-0" />
        <span className="max-[479px]:sr-only">{label}</span>
      </a>
    );
  }

  return (
    <>
      <button
        ref={trigger}
        type="button"
        aria-expanded={open}
        className={`${TRIGGER} discord-trigger`}
        {...({ popovertarget: id } as Record<string, string>)}
      >
        <DiscordIcon className="h-[18px] w-[18px] shrink-0" />
        <span className="max-[479px]:sr-only">{label}</span>
        <ChevronDown aria-hidden="true" className="discord-chevron h-4 w-4 shrink-0" />
      </button>
      <div ref={menu} id={id} className="discord-menu" {...({ popover: "auto" } as Record<string, string>)}>
        <ul aria-label={menuLabel} className="flex flex-col gap-1">
          {servers.map((s) => (
            <li key={s.href}>
              <a
                href={s.href}
                target="_blank"
                rel="noreferrer noopener"
                onClick={() => menu.current?.hidePopover()}
                className="flex flex-col gap-0.5 rounded-lg px-3 py-2.5 transition-colors duration-150 hover:bg-[hsl(240_7%_14%)]"
              >
                <span className="text-[15px] font-bold leading-tight text-foreground">{s.name}</span>
                <span className="text-[13px] font-light leading-tight text-muted-foreground">{s.note}</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
};
