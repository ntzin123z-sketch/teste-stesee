import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, Star, X } from "lucide-react";
import * as Icons from "lucide-react";
import { cn } from "@/lib/utils";
import { CHECKOUT_URL, type Testimonial } from "@/lib/suabet";

export function CTAButton({
  children,
  className,
  size = "lg",
}: {
  children: ReactNode;
  className?: string;
  size?: "sm" | "lg" | "xl";
}) {
  return (
    <a
      href={CHECKOUT_URL}
      className={cn(
        "inline-flex select-none items-center justify-center rounded-lg bg-accent font-extrabold uppercase tracking-tight text-accent-foreground shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.985]",
        size === "sm" && "min-h-11 px-4 text-xs sm:text-sm",
        size === "lg" && "min-h-14 w-full px-6 text-base sm:w-auto sm:text-lg",
        size === "xl" && "min-h-16 w-full px-8 text-lg sm:text-xl",
        className,
      )}
    >
      {children}
    </a>
  );
}

export function Tag({ children }: { children: ReactNode }) {
  return (
    <span className="inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs">
      {children}
    </span>
  );
}

export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e?.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={cn(
        "transition-all duration-700 ease-out",
        shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0",
        className,
      )}
    >
      {children}
    </div>
  );
}

export function Section({
  children,
  className,
  id,
}: {
  children: ReactNode;
  className?: string;
  id?: string;
}) {
  return (
    <section id={id} className={cn("px-[20px] py-16 sm:px-6 sm:py-24", className)}>
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function FeatureCard({
  title,
  description,
  icon,
}: {
  title: string;
  description: string;
  icon: string;
}) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[icon] ?? Icons.Sparkles;
  return (
    <div className="group h-full rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40">
      <div className="mb-5 grid h-11 w-11 place-items-center rounded-lg border border-accent/25 bg-accent/10">
        <Icon className="h-5 w-5 text-accent" strokeWidth={2} />
      </div>
      <h3 className="text-base font-bold text-foreground sm:text-lg">{title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{description}</p>
    </div>
  );
}

export function BenefitItem({ label, icon }: { label: string; icon: string }) {
  const Icon = (Icons as unknown as Record<string, Icons.LucideIcon>)[icon] ?? Icons.Check;
  return (
    <div className="flex min-w-0 items-center gap-3 px-2 py-4">
      <Icon className="h-5 w-5 shrink-0 text-accent" strokeWidth={2.25} />
      <span className="min-w-0 text-[11px] font-extrabold uppercase leading-tight tracking-wider text-foreground sm:text-sm">
        {label}
      </span>
    </div>
  );
}

export function Stars() {
  return (
    <div className="flex gap-1" aria-label="5 de 5 estrelas">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className="h-4 w-4 fill-accent text-accent" />
      ))}
    </div>
  );
}

export function TestimonialCard({ item }: { item: Testimonial }) {
  return (
    <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7">
      <Stars />
      <p className="mt-4 whitespace-pre-line font-display text-3xl font-black uppercase leading-[0.95] tracking-tight text-accent sm:text-4xl">
        {item.highlight}
      </p>
      <blockquote className="mt-5 flex-1 text-sm leading-relaxed text-muted-foreground">
        “{item.text}”
      </blockquote>
      <figcaption className="mt-6 flex items-center gap-3 border-t border-border pt-5">
        <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-xs font-bold text-accent">
          {item.initials}
        </span>
        <span className="min-w-0 truncate text-sm font-semibold text-foreground">{item.name}</span>
      </figcaption>
    </figure>
  );
}

export function CheckLine({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <Check className="mt-0.5 h-5 w-5 shrink-0 text-accent" strokeWidth={3} />
      <span className="text-sm text-foreground sm:text-base">{children}</span>
    </li>
  );
}

export function CrossLine({ children }: { children: ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <X className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground/70" strokeWidth={3} />
      <span className="text-sm text-muted-foreground sm:text-base">{children}</span>
    </li>
  );
}

export function BrowserMock({
  src,
  alt,
  priority,
}: {
  src: string;
  alt: string;
  priority?: boolean;
}) {
  return (
    <div className="overflow-hidden rounded-xl border border-border bg-card shadow-elegant">
      <div className="flex items-center gap-2 border-b border-border bg-secondary px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-muted-foreground/40" />
        <span className="h-2.5 w-2.5 rounded-full bg-accent/70" />
        <span className="ml-3 hidden flex-1 truncate rounded-md bg-background px-3 py-1 text-[11px] text-muted-foreground sm:block">
          suabet.app/admin
        </span>
      </div>
      <img
        src={src}
        alt={alt}
        loading={priority ? "eager" : "lazy"}
        decoding="async"
        className="block w-full"
      />
    </div>
  );
}
