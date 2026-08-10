import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ASSETS, FAQS, FEATURES, PRICE, TESTIMONIALS, VALUE_STACK } from "@/lib/suabet";
import {
  BenefitItem,
  BrowserMock,
  CTAButton,
  CheckLine,
  CrossLine,
  FeatureCard,
  Reveal,
  Section,
  Tag,
  TestimonialCard,
} from "./primitives";

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden px-[20px] pb-14 pt-10 sm:px-6 sm:pt-16">
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]" />
      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14">
        <div className="min-w-0">
          <Reveal>
            <Tag>Entre para o outro lado do mercado</Tag>
          </Reveal>
          <Reveal delay={60}>
            <h1 className="mt-5 font-display text-[2.6rem] font-black uppercase leading-[0.94] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-[4.2rem]">
              Seja dono da sua
              <br />
              <span className="text-accent">própria casa de apostas</span>
            </h1>
          </Reveal>
          <Reveal delay={120}>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Entre no mercado bilionário das apostas online com uma estrutura completa para
              começar seu próprio projeto.
            </p>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              Tenha sua própria plataforma, personalize sua marca e comece sem precisar
              desenvolver tudo do zero.
            </p>
          </Reveal>
          <Reveal delay={180}>
            <div className="mt-8">
              <CTAButton size="xl" className="sm:w-auto">
                Quero minha casa de apostas
              </CTAButton>
              <ul className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground">
                <li>
                  <span className="text-accent">✓</span> Pagamento único
                </li>
                <li>
                  <span className="text-accent">✓</span> Sem mensalidades
                </li>
                <li>
                  <span className="text-accent">✓</span> Acesso imediato
                </li>
              </ul>
            </div>
          </Reveal>
        </div>

        <Reveal delay={80} className="min-w-0">
          <div className="relative">
            <div className="pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-accent/10 blur-3xl" />
            <img
              src={ASSETS.art}
              alt="SuaBet — plataforma de apostas completa"
              fetchPriority="high"
              decoding="async"
              className="w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
            />
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function BenefitsBar() {
  const items = [
    { label: "Código-fonte completo", icon: "Code2" },
    { label: "100% personalizável", icon: "Palette" },
    { label: "Painel administrativo", icon: "LayoutDashboard" },
    { label: "Acesso imediato", icon: "Zap" },
  ];
  return (
    <div className="border-y border-border bg-card/60">
      <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 px-[20px] py-2 sm:px-6 lg:grid-cols-4">
        {items.map((i) => (
          <BenefitItem key={i.label} {...i} />
        ))}
      </div>
    </div>
  );
}

export function Opportunity() {
  return (
    <Section>
      <Reveal className="max-w-3xl">
        <Tag>O outro lado</Tag>
        <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Você já conhece o mercado das apostas.
          <br />
          <span className="text-accent">Agora conheça o lado de quem tem a plataforma.</span>
        </h2>
        <p className="mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Todos os dias milhares de pessoas acessam plataformas de apostas online. Mas existe uma
          estrutura inteira por trás de cada operação.
        </p>
        <p className="mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg">
          Com a SuaBet, você começa com uma base já desenvolvida para construir e personalizar seu
          próprio projeto.
        </p>
      </Reveal>

      <Reveal delay={80}>
        <p className="mt-10 border-l-2 border-accent pl-5 font-display text-2xl font-black uppercase leading-[1.05] tracking-tight text-foreground sm:text-4xl">
          Você <span className="text-accent">não precisa começar do zero.</span>
        </p>
        <div className="mt-8">
          <CTAButton size="lg">Quero começar meu projeto</CTAButton>
        </div>
      </Reveal>
    </Section>
  );
}

export function ProductDemo() {
  const points = [
    { t: "Painel Administrativo", d: "Gestão centralizada da plataforma." },
    { t: "Personalização", d: "Adapte identidade, marca e elementos visuais." },
    { t: "Estrutura completa", d: "Comece com uma base já desenvolvida." },
  ];
  return (
    <Section className="bg-card/40">
      <Reveal className="max-w-2xl">
        <Tag>Veja por dentro</Tag>
        <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Uma estrutura completa na sua mão.
        </h2>
      </Reveal>
      <div className="mt-10 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]">
        <Reveal className="min-w-0">
          <BrowserMock src={ASSETS.panel} alt="Painel administrativo SuaBet" />
        </Reveal>
        <Reveal delay={80} className="min-w-0">
          <ul className="space-y-6">
            {points.map((p) => (
              <li key={p.t} className="border-l-2 border-accent/60 pl-5">
                <h3 className="text-lg font-bold text-foreground">{p.t}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{p.d}</p>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </Section>
  );
}

export function Features() {
  return (
    <Section>
      <Reveal className="mx-auto max-w-3xl text-center">
        <Tag>Funcionalidades</Tag>
        <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Tudo que uma grande casa oferece.
          <br />
          <span className="text-accent">Agora pode ser seu.</span>
        </h2>
      </Reveal>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((f, i) => (
          <Reveal key={f.title} delay={(i % 3) * 60}>
            <FeatureCard {...f} />
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-12 text-center">
        <CTAButton size="lg">Quero minha casa de apostas</CTAButton>
      </Reveal>
    </Section>
  );
}

export function WhyNotFromScratch() {
  const scratch = [
    "Desenvolvimento",
    "Design",
    "Versão mobile",
    "Painel administrativo",
    "Área de usuários",
    "Estrutura da plataforma",
    "Testes",
    "Personalização",
  ];
  const suabet = [
    "Estrutura desenvolvida",
    "Painel administrativo",
    "Desktop + mobile",
    "Código-fonte",
    "Personalização",
    "Acesso imediato",
  ];
  return (
    <Section className="bg-card/40">
      <Reveal className="max-w-3xl">
        <h2 className="font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Por que gastar tempo e dinheiro começando tudo do zero?
        </h2>
      </Reveal>
      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-xl border border-border bg-background p-6 sm:p-8">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-muted-foreground">
              Começar do zero
            </h3>
            <ul className="mt-6 space-y-4">
              {scratch.map((s) => (
                <CrossLine key={s}>{s}</CrossLine>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={80}>
          <div className="h-full rounded-xl border border-accent/40 bg-background p-6 shadow-glow sm:p-8">
            <h3 className="text-sm font-extrabold uppercase tracking-[0.16em] text-accent">
              Começar com a SuaBet
            </h3>
            <ul className="mt-6 space-y-4">
              {suabet.map((s) => (
                <CheckLine key={s}>{s}</CheckLine>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
      <Reveal className="mt-10">
        <p className="max-w-2xl text-base text-muted-foreground sm:text-lg">
          Comece com uma base pronta e concentre seus esforços em construir seu projeto.
        </p>
        <div className="mt-7">
          <CTAButton size="lg">Quero a estrutura completa</CTAButton>
        </div>
      </Reveal>
    </Section>
  );
}

export function VisualProof() {
  const badges = [
    "Painel administrativo",
    "Interface responsiva",
    "Personalizável",
    "Estrutura completa",
  ];
  return (
    <Section>
      <Reveal className="mx-auto max-w-3xl text-center">
        <Tag>É isso que você recebe</Tag>
        <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Não é teoria.
          <br />
          <span className="text-accent">Veja a plataforma funcionando.</span>
        </h2>
      </Reveal>
      <Reveal delay={60} className="mt-12">
        <BrowserMock src={ASSETS.panel} alt="Plataforma SuaBet em funcionamento" />
      </Reveal>
      <Reveal delay={100}>
        <div className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
          {badges.map((b) => (
            <span
              key={b}
              className="rounded-lg border border-border bg-card px-4 py-3 text-center text-xs font-semibold text-foreground sm:text-sm"
            >
              {b}
            </span>
          ))}
        </div>
        <p className="mt-10 text-center font-display text-2xl font-black uppercase tracking-tight text-foreground sm:text-4xl">
          Sua marca. Seu projeto. <span className="text-accent">Sua plataforma.</span>
        </p>
      </Reveal>
    </Section>
  );
}

export function SocialProof() {
  return (
    <Section className="bg-card/40">
      <Reveal className="max-w-2xl">
        <h2 className="font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Quem decidiu entrar para o outro lado
        </h2>
        <p className="mt-4 text-base text-muted-foreground sm:text-lg">
          Veja relatos de quem começou a construir seu próprio projeto.
        </p>
      </Reveal>
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {TESTIMONIALS.map((t, i) => (
          <Reveal key={t.name} delay={(i % 2) * 60}>
            <TestimonialCard item={t} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

export function WhatYouGet() {
  return (
    <Section>
      <div className="grid items-center gap-10 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <Tag>Seu acesso</Tag>
          <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-4xl">
            Tudo que você precisa para dar o primeiro passo.
          </h2>
          <ul className="mt-8 space-y-4 rounded-xl border border-border bg-card p-6 sm:p-8">
            {VALUE_STACK.map((v) => (
              <CheckLine key={v}>{v}</CheckLine>
            ))}
          </ul>
          <div className="mt-8">
            <CTAButton size="lg">Quero minha casa de apostas</CTAButton>
          </div>
        </Reveal>
        <Reveal delay={80} className="min-w-0">
          <img
            src={ASSETS.art}
            alt="SuaBet — estrutura completa"
            loading="lazy"
            decoding="async"
            className="w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          />
        </Reveal>
      </div>
    </Section>
  );
}

export function PriceBlock({
  cta = "Quero minha casa de apostas",
  note = "Acesso liberado após a confirmação do pagamento.",
}: {
  cta?: string;
  note?: string;
}) {
  return (
    <div className="rounded-2xl border border-accent/40 bg-card p-6 text-center shadow-glow sm:p-10">
      <p className="text-base text-muted-foreground line-through sm:text-lg">De {PRICE.from}</p>
      <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.24em] text-accent sm:text-sm">
        Hoje por apenas
      </p>
      <p className="mt-2 font-display text-[3.4rem] font-black leading-none tracking-[-0.03em] text-accent sm:text-8xl">
        {PRICE.now}
      </p>
      <p className="mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-foreground sm:text-sm">
        Pagamento único · Sem mensalidades
      </p>
      <div className="mt-7">
        <CTAButton size="xl">{cta}</CTAButton>
      </div>
      <p className="mt-4 text-xs text-muted-foreground sm:text-sm">{note}</p>
    </div>
  );
}

export function ValueAnchor() {
  const costs = [
    "Desenvolvimento",
    "Design",
    "Painel administrativo",
    "Mobile",
    "Personalização",
    "Infraestrutura de projeto",
  ];
  return (
    <Section className="bg-card/40">
      <Reveal className="max-w-3xl">
        <h2 className="font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Quanto custaria desenvolver tudo isso do zero?
        </h2>
      </Reveal>
      <div className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3">
        {costs.map((c, i) => (
          <Reveal key={c} delay={(i % 3) * 50}>
            <div className="h-full rounded-lg border border-border bg-background px-4 py-5 text-sm font-semibold text-foreground sm:text-base">
              {c}
            </div>
          </Reveal>
        ))}
      </div>
      <Reveal className="mt-10">
        <p className="max-w-2xl text-lg font-bold text-foreground sm:text-2xl">
          Você não precisa começar pagando por todo esse desenvolvimento.
        </p>
      </Reveal>
      <Reveal delay={60} className="mx-auto mt-10 max-w-2xl">
        <PriceBlock />
      </Reveal>
    </Section>
  );
}

export function OfferBlock() {
  return (
    <section id="oferta" className="border-y border-accent/20 bg-secondary px-[20px] py-16 sm:px-6 sm:py-24">
      <div className="mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2">
        <Reveal className="min-w-0">
          <h2 className="font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
            Seu primeiro passo para entrar nesse mercado{" "}
            <span className="text-accent">começa aqui.</span>
          </h2>
          <p className="mt-5 text-base text-muted-foreground sm:text-lg">
            Tenha acesso à estrutura SuaBet e comece seu próprio projeto sem desenvolver tudo do
            zero.
          </p>
          <div className="mt-8 flex flex-wrap items-end gap-4">
            <span className="text-lg text-muted-foreground line-through">De {PRICE.from}</span>
            <span className="font-display text-5xl font-black leading-none text-accent sm:text-6xl">
              {PRICE.now}
            </span>
          </div>
          <p className="mt-3 text-xs font-extrabold uppercase tracking-[0.18em] text-foreground sm:text-sm">
            Pagamento único • Sem mensalidades
          </p>
          <div className="mt-8">
            <CTAButton size="xl">Sim, quero começar agora</CTAButton>
          </div>
        </Reveal>
        <Reveal delay={80} className="min-w-0">
          <img
            src={ASSETS.art}
            alt="Oferta SuaBet"
            loading="lazy"
            decoding="async"
            className="w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
          />
        </Reveal>
      </div>
    </section>
  );
}

export function FAQ() {
  return (
    <Section id="faq">
      <Reveal className="max-w-2xl">
        <Tag>Dúvidas</Tag>
        <h2 className="mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl">
          Perguntas frequentes
        </h2>
      </Reveal>
      <Reveal delay={60} className="mt-10">
        <Accordion type="single" collapsible className="w-full">
          {FAQS.map((f, i) => (
            <AccordionItem key={f.q} value={`item-${i}`} className="border-border">
              <AccordionTrigger className="py-5 text-left text-base font-bold text-foreground hover:text-accent sm:text-lg">
                {f.q}
              </AccordionTrigger>
              <AccordionContent className="text-sm leading-relaxed text-muted-foreground sm:text-base">
                {f.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </Reveal>
    </Section>
  );
}

export function FinalCTA() {
  return (
    <Section className="relative overflow-hidden text-center">
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" />
      <Reveal className="relative">
        <p className="text-xs font-extrabold uppercase tracking-[0.22em] text-muted-foreground sm:text-sm">
          Você já conhece um lado desse mercado.
        </p>
        <h2 className="mx-auto mt-5 max-w-4xl font-display text-4xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-foreground sm:text-7xl">
          Agora é hora de
          <br />
          <span className="text-accent">conhecer o outro.</span>
        </h2>
        <p className="mt-6 text-base text-muted-foreground sm:text-lg">
          Comece seu próprio projeto com uma estrutura completa.
        </p>
        <div className="mt-8 flex flex-wrap items-end justify-center gap-4">
          <span className="text-lg text-muted-foreground line-through">De {PRICE.from}</span>
          <span className="font-display text-6xl font-black leading-none text-accent sm:text-7xl">
            {PRICE.now}
          </span>
        </div>
        <div className="mx-auto mt-9 max-w-xl">
          <CTAButton size="xl">Quero minha casa de apostas</CTAButton>
          <p className="mt-4 text-xs text-muted-foreground sm:text-sm">
            Pagamento único • Sem mensalidades • Acesso imediato
          </p>
        </div>
      </Reveal>
    </Section>
  );
}
