import { describe, expect, it } from "vitest";
import { pickHeroMotionFormat, resolveLandingCta } from "./landing";

describe("resolveLandingCta", () => {
  it("leva ao login quando o contato não foi configurado", () => {
    expect(resolveLandingCta(undefined)).toEqual({ kind: "login", href: "/entrar" });
    expect(resolveLandingCta("   ")).toEqual({ kind: "login", href: "/entrar" });
  });

  it("aceita link https como demonstração externa", () => {
    expect(resolveLandingCta("https://wa.me/5511000000000")).toEqual({
      kind: "demo",
      href: "https://wa.me/5511000000000",
      external: true,
    });
  });

  it("aceita mailto sem abrir nova aba", () => {
    expect(resolveLandingCta("mailto:contato@example.com")).toMatchObject({
      kind: "demo",
      external: false,
    });
  });

  it("recusa protocolo inseguro ou valor inválido", () => {
    expect(resolveLandingCta("javascript:alert(1)").kind).toBe("login");
    expect(resolveLandingCta("http://example.com").kind).toBe("login");
    expect(resolveLandingCta("não é url").kind).toBe("login");
  });
});

describe("pickHeroMotionFormat", () => {
  const plays = (...types: string[]) => (type: string) => (types.some((t) => type.includes(t)) ? "probably" : "");

  it("usa WebM VP9 fora do WebKit da Apple", () => {
    expect(pickHeroMotionFormat({ vendor: "Google Inc.", canPlayType: plays("webm", "hvc1") })).toBe("webm");
    expect(pickHeroMotionFormat({ vendor: "", canPlayType: plays("webm") })).toBe("webm");
  });

  it("usa HEVC no WebKit da Apple, mesmo quando ele também toca WebM", () => {
    expect(pickHeroMotionFormat({ vendor: "Apple Computer, Inc.", canPlayType: plays("webm", "hvc1") })).toBe("hevc");
  });

  it("fica sem motion quando o navegador não toca o formato com alfa", () => {
    expect(pickHeroMotionFormat({ vendor: "Apple Computer, Inc.", canPlayType: plays("webm") })).toBeNull();
    expect(pickHeroMotionFormat({ vendor: "Google Inc.", canPlayType: plays("hvc1") })).toBeNull();
    expect(pickHeroMotionFormat({ vendor: "", canPlayType: plays() })).toBeNull();
  });
});
