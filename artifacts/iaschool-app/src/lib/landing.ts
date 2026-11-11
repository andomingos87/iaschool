/**
 * Destino do botão "Agendar demonstração" da landing.
 *
 * Vem de `VITE_DEMO_CONTACT_URL` (WhatsApp, agenda ou e-mail). Sem valor
 * válido, a landing não inventa contato e leva o visitante ao login.
 */
export type LandingCta =
  | { kind: "demo"; href: string; external: boolean }
  | { kind: "login"; href: "/entrar" };

const ALLOWED_PROTOCOLS = new Set(["https:", "mailto:"]);

export function resolveLandingCta(raw: string | undefined): LandingCta {
  const value = raw?.trim();
  if (!value) return { kind: "login", href: "/entrar" };
  try {
    const url = new URL(value);
    if (!ALLOWED_PROTOCOLS.has(url.protocol)) {
      return { kind: "login", href: "/entrar" };
    }
    return { kind: "demo", href: url.toString(), external: url.protocol === "https:" };
  } catch {
    return { kind: "login", href: "/entrar" };
  }
}

/**
 * Formato do motion da hero que o navegador toca com fundo transparente.
 *
 * WebKit (Safari e todo navegador no iOS) só mostra o alfa em HEVC; os demais,
 * em WebM VP9. Sem nenhum dos dois a landing fica com a ilustração estática.
 */
export type HeroMotionFormat = "webm" | "hevc";

export interface HeroMotionSupport {
  /** `navigator.vendor`: "Apple Computer, Inc." em todo WebKit da Apple. */
  vendor: string;
  /** `HTMLVideoElement.canPlayType`: "" quando o navegador não toca o tipo. */
  canPlayType: (type: string) => string;
}

export function pickHeroMotionFormat({ vendor, canPlayType }: HeroMotionSupport): HeroMotionFormat | null {
  if (vendor.startsWith("Apple")) {
    return canPlayType('video/mp4; codecs="hvc1"') ? "hevc" : null;
  }
  return canPlayType('video/webm; codecs="vp9"') ? "webm" : null;
}
