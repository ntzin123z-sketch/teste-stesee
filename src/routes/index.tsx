import { createFileRoute } from "@tanstack/react-router";
import { SiteFooter, SiteHeader, StickyCTA } from "@/components/suabet/chrome";
import {
  BenefitsBar,
  FAQ,
  Features,
  FinalCTA,
  Hero,
  OfferBlock,
  Opportunity,
  ProductDemo,
  SocialProof,
  ValueAnchor,
  VisualProof,
  WhatYouGet,
  WhyNotFromScratch,
} from "@/components/suabet/sections";

const TITLE = "Seja Dono da Sua Própria Casa de Apostas | SuaBet";
const DESCRIPTION =
  "Comece seu próprio projeto com uma estrutura completa e personalizável.";

export const Route = createFileRoute("/")({
  component: Index,
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { property: "og:image", content: "https://i.imgur.com/hupgFJ4.png" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: "https://i.imgur.com/hupgFJ4.png" },
    ],
    links: [{ rel: "canonical", href: "/" }],
  }),
});

function Index() {
  return (
    <div className="min-h-screen bg-background pb-20 lg:pb-0">
      <SiteHeader />
      <main>
        <Hero />
        <BenefitsBar />
        <Opportunity />
        <ProductDemo />
        <Features />
        <WhyNotFromScratch />
        <VisualProof />
        <SocialProof />
        <WhatYouGet />
        <ValueAnchor />
        <OfferBlock />
        <FAQ />
        <FinalCTA />
      </main>
      <SiteFooter />
      <StickyCTA />
    </div>
  );
}
