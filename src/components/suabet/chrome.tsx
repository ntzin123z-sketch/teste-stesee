import { useEffect, useState } from "react";
import { ASSETS, PRICE } from "@/lib/suabet";
import { CTAButton } from "./primitives";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-[20px] py-3 sm:px-6">
        <a href="#top" className="flex min-w-0 items-center">
          <img
            src={ASSETS.logo}
            alt="SuaBet"
            width={140}
            height={36}
            className="h-8 w-auto sm:h-9"
          />
        </a>
        <CTAButton size="sm">Quero começar</CTAButton>
      </div>
    </header>
  );
}

export function StickyCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const onScroll = () => setShow(window.scrollY > window.innerHeight * 0.85);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className={`fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 px-[18px] py-3 backdrop-blur-md transition-all duration-300 lg:hidden ${
        show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"
      }`}
    >
      <CTAButton size="lg" className="w-full">
        Quero começar — {PRICE.nowShort}
      </CTAButton>
    </div>
  );
}

export function SiteFooter() {
  return (
    <footer className="border-t border-border px-[20px] py-12 sm:px-6">
      <div className="mx-auto flex w-full max-w-6xl flex-col gap-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <img
              src={ASSETS.logo}
              alt="SuaBet"
              loading="lazy"
              className="h-8 w-auto"
            />
            <p className="mt-3 text-sm text-muted-foreground">
              SuaBet — Tecnologia para projetos digitais.
            </p>
          </div>
          <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground">
            <a className="transition-colors hover:text-accent" href="#faq">
              Termos de Uso
            </a>
            <a className="transition-colors hover:text-accent" href="#faq">
              Política de Privacidade
            </a>
            <a className="transition-colors hover:text-accent" href="#faq">
              Suporte
            </a>
          </nav>
        </div>
        <p className="border-t border-border pt-6 text-xs text-muted-foreground/80">
          © {new Date().getFullYear()} SuaBet. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
