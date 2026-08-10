import { i as __toESM } from "../_runtime.mjs";
import { a as Trigger2, c as require_react, i as Root2, n as Header, r as Item, s as require_jsx_runtime, t as Content2 } from "../_libs/@radix-ui/react-accordion+[...].mjs";
import { a as ChevronDown, i as Sparkles, n as X, o as Check, r as Star, t as lucide_react_exports } from "../_libs/lucide-react.mjs";
import { t as clsx } from "../_libs/clsx.mjs";
import { t as twMerge } from "../_libs/tailwind-merge.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-Bp2FENJs.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var CHECKOUT_URL = "https://pay.cakto.com.br/gx48kzq_1031649";
var ASSETS = {
	logo: "https://i.imgur.com/Kfi13ea.png",
	panel: "https://i.imgur.com/8WviZLJ.jpeg",
	art: "https://i.imgur.com/hupgFJ4.png"
};
var PRICE = {
	from: "R$ 297,90",
	now: "R$ 97,90",
	nowShort: "R$97,90"
};
var FEATURES = [
	{
		title: "Painel Administrativo",
		description: "Tenha o controle da estrutura da sua plataforma através de um painel centralizado.",
		icon: "LayoutDashboard"
	},
	{
		title: "100% Personalizável",
		description: "Adapte nome, logo, cores, banners e identidade visual ao seu projeto.",
		icon: "Palette"
	},
	{
		title: "Cassino Completo",
		description: "Uma estrutura preparada para organizar a experiência e os recursos da plataforma.",
		icon: "Dices"
	},
	{
		title: "Gestão de Usuários",
		description: "Visualize e gerencie os usuários cadastrados através do painel.",
		icon: "Users"
	},
	{
		title: "Carteira & Movimentações",
		description: "Acompanhe informações e movimentações da plataforma de forma centralizada.",
		icon: "Wallet"
	},
	{
		title: "Bônus & Promoções",
		description: "Estrutura preparada para criação e gerenciamento de campanhas promocionais.",
		icon: "Gift"
	},
	{
		title: "Programa de Indicação",
		description: "Recursos para trabalhar indicações e crescimento da base.",
		icon: "Share2"
	},
	{
		title: "Área do Jogador",
		description: "Cadastro, login, conta individual e experiência personalizada.",
		icon: "UserCircle2"
	},
	{
		title: "Desktop + Mobile",
		description: "Interface responsiva preparada para computadores, tablets e celulares.",
		icon: "MonitorSmartphone"
	},
	{
		title: "Código-Fonte Completo",
		description: "Tenha acesso à estrutura do projeto para personalizar e evoluir sua plataforma.",
		icon: "Code2"
	},
	{
		title: "Comunidade Exclusiva",
		description: "Acesso a conteúdos, novidades e comunidade de compradores.",
		icon: "MessagesSquare"
	},
	{
		title: "Acesso Imediato",
		description: "Receba as informações de acesso após a confirmação da compra.",
		icon: "Zap"
	}
];
var TESTIMONIALS = [
	{
		highlight: "R$ 10 MIL\nEM 4 DIAS",
		text: "Entrei sem conhecer praticamente nada desse mercado. Coloquei meu projeto no ar e em quatro dias já tinha movimentado R$10 mil pela plataforma.",
		name: "João Santos",
		initials: "JS"
	},
	{
		highlight: "PROJETO\nFORA DO PAPEL",
		text: "Eu sempre achei que ter uma casa de apostas exigia uma estrutura gigantesca. Quando conheci a solução, consegui finalmente começar meu projeto.",
		name: "Arthur Gabriel",
		initials: "AG"
	},
	{
		highlight: "SEM COMEÇAR\nDO ZERO",
		text: "A maior surpresa foi já receber uma estrutura que eu pudesse personalizar. Economizei muito tempo comparado a começar do zero.",
		name: "Rafael Porto",
		initials: "RP"
	},
	{
		highlight: "R$ 18.490\nEM 12 DIAS",
		text: "R$ 18.490 movimentados em 12 dias. Eu já acompanhava esse mercado há bastante tempo, mas nunca tinha imaginado começar um projeto próprio. Foi aí que resolvi entrar para o outro lado.",
		name: "Lidia Martins",
		initials: "LM"
	}
];
var FAQS = [
	{
		q: "O que eu recebo depois da compra?",
		a: "Você recebe acesso à solução SuaBet e às informações necessárias para acessar os materiais incluídos na oferta."
	},
	{
		q: "Eu preciso saber programar?",
		a: "A estrutura já está desenvolvida. O nível de conhecimento necessário depende das personalizações e configurações que você pretende realizar."
	},
	{
		q: "Posso colocar minha própria marca?",
		a: "Sim. A estrutura foi pensada para permitir personalização de identidade visual e elementos do projeto."
	},
	{
		q: "Existe mensalidade?",
		a: "Não. O valor de R$97,90 desta oferta é cobrado uma única vez."
	},
	{
		q: "O acesso é imediato?",
		a: "Após a confirmação do pagamento, as informações de acesso são enviadas ao comprador."
	},
	{
		q: "Funciona no celular?",
		a: "A interface é responsiva e preparada para desktop e dispositivos móveis."
	}
];
var VALUE_STACK = [
	"SuaBet — Plataforma Completa",
	"Código-fonte",
	"Painel administrativo",
	"Versão desktop",
	"Versão mobile",
	"Estrutura personalizável",
	"Comunidade exclusiva",
	"Acesso imediato"
];
function cn(...inputs) {
	return twMerge(clsx(inputs));
}
function CTAButton({ children, className, size = "lg" }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
		href: CHECKOUT_URL,
		className: cn("inline-flex select-none items-center justify-center rounded-lg bg-accent font-extrabold uppercase tracking-tight text-accent-foreground shadow-glow transition-all duration-200 hover:brightness-110 active:scale-[0.985]", size === "sm" && "min-h-11 px-4 text-xs sm:text-sm", size === "lg" && "min-h-14 w-full px-6 text-base sm:w-auto sm:text-lg", size === "xl" && "min-h-16 w-full px-8 text-lg sm:text-xl", className),
		children
	});
}
function Tag({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
		className: "inline-flex items-center rounded-full border border-accent/30 bg-accent/10 px-3 py-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-accent sm:text-xs",
		children
	});
}
function Reveal({ children, className, delay = 0 }) {
	const ref = (0, import_react.useRef)(null);
	const [shown, setShown] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const el = ref.current;
		if (!el) return;
		const io = new IntersectionObserver(([e]) => {
			if (e?.isIntersecting) {
				setShown(true);
				io.disconnect();
			}
		}, { rootMargin: "0px 0px -8% 0px" });
		io.observe(el);
		return () => io.disconnect();
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		ref,
		style: { transitionDelay: `${delay}ms` },
		className: cn("transition-all duration-700 ease-out", shown ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0", className),
		children
	});
}
function Section({ children, className, id }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id,
		className: cn("px-[20px] py-16 sm:px-6 sm:py-24", className),
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto w-full max-w-6xl",
			children
		})
	});
}
function FeatureCard({ title, description, icon }) {
	const Icon = lucide_react_exports[icon] ?? Sparkles;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group h-full rounded-xl border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mb-5 grid h-11 w-11 place-items-center rounded-lg border border-accent/25 bg-accent/10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
					className: "h-5 w-5 text-accent",
					strokeWidth: 2
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-base font-bold text-foreground sm:text-lg",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 text-sm leading-relaxed text-muted-foreground",
				children: description
			})
		]
	});
}
function BenefitItem({ label, icon }) {
	const Icon = lucide_react_exports[icon] ?? Check;
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "flex min-w-0 items-center gap-3 px-2 py-4",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, {
			className: "h-5 w-5 shrink-0 text-accent",
			strokeWidth: 2.25
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "min-w-0 text-[11px] font-extrabold uppercase leading-tight tracking-wider text-foreground sm:text-sm",
			children: label
		})]
	});
}
function Stars() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "flex gap-1",
		"aria-label": "5 de 5 estrelas",
		children: Array.from({ length: 5 }).map((_, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Star, { className: "h-4 w-4 fill-accent text-accent" }, i))
	});
}
function TestimonialCard({ item }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figure", {
		className: "flex h-full flex-col rounded-xl border border-border bg-card p-6 transition-colors duration-300 hover:border-accent/40 sm:p-7",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Stars, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 whitespace-pre-line font-display text-3xl font-black uppercase leading-[0.95] tracking-tight text-accent sm:text-4xl",
				children: item.highlight
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("blockquote", {
				className: "mt-5 flex-1 text-sm leading-relaxed text-muted-foreground",
				children: [
					"“",
					item.text,
					"”"
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("figcaption", {
				className: "mt-6 flex items-center gap-3 border-t border-border pt-5",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "grid h-9 w-9 shrink-0 place-items-center rounded-full border border-accent/30 bg-accent/10 text-xs font-bold text-accent",
					children: item.initials
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "min-w-0 truncate text-sm font-semibold text-foreground",
					children: item.name
				})]
			})
		]
	});
}
function CheckLine({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-start gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, {
			className: "mt-0.5 h-5 w-5 shrink-0 text-accent",
			strokeWidth: 3
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-foreground sm:text-base",
			children
		})]
	});
}
function CrossLine({ children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
		className: "flex items-start gap-3",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(X, {
			className: "mt-0.5 h-5 w-5 shrink-0 text-muted-foreground/70",
			strokeWidth: 3
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
			className: "text-sm text-muted-foreground sm:text-base",
			children
		})]
	});
}
function BrowserMock({ src, alt, priority }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "overflow-hidden rounded-xl border border-border bg-card shadow-elegant",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 border-b border-border bg-secondary px-4 py-3",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-muted-foreground/40" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-muted-foreground/40" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2.5 w-2.5 rounded-full bg-accent/70" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "ml-3 hidden flex-1 truncate rounded-md bg-background px-3 py-1 text-[11px] text-muted-foreground sm:block",
					children: "suabet.app/admin"
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
			src,
			alt,
			loading: priority ? "eager" : "lazy",
			decoding: "async",
			className: "block w-full"
		})]
	});
}
function SiteHeader() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("header", {
		className: "sticky top-0 z-40 border-b border-border/70 bg-background/85 backdrop-blur-md",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid w-full max-w-6xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-[20px] py-3 sm:px-6",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
				href: "#top",
				className: "flex min-w-0 items-center",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: ASSETS.logo,
					alt: "SuaBet",
					width: 140,
					height: 36,
					className: "h-8 w-auto sm:h-9"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
				size: "sm",
				children: "Quero começar"
			})]
		})
	});
}
function StickyCTA() {
	const [show, setShow] = (0, import_react.useState)(false);
	(0, import_react.useEffect)(() => {
		const onScroll = () => setShow(window.scrollY > window.innerHeight * .85);
		onScroll();
		window.addEventListener("scroll", onScroll, { passive: true });
		return () => window.removeEventListener("scroll", onScroll);
	}, []);
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: `fixed inset-x-0 bottom-0 z-50 border-t border-border bg-background/95 px-[18px] py-3 backdrop-blur-md transition-all duration-300 lg:hidden ${show ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-full opacity-0"}`,
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(CTAButton, {
			size: "lg",
			className: "w-full",
			children: ["Quero começar — ", PRICE.nowShort]
		})
	});
}
function SiteFooter() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("footer", {
		className: "border-t border-border px-[20px] py-12 sm:px-6",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto flex w-full max-w-6xl flex-col gap-8",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "min-w-0",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: ASSETS.logo,
						alt: "SuaBet",
						loading: "lazy",
						className: "h-8 w-auto"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-sm text-muted-foreground",
						children: "SuaBet — Tecnologia para projetos digitais."
					})]
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("nav", {
					className: "flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted-foreground",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "transition-colors hover:text-accent",
							href: "#faq",
							children: "Termos de Uso"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "transition-colors hover:text-accent",
							href: "#faq",
							children: "Política de Privacidade"
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							className: "transition-colors hover:text-accent",
							href: "#faq",
							children: "Suporte"
						})
					]
				})]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "border-t border-border pt-6 text-xs text-muted-foreground/80",
				children: [
					"© ",
					(/* @__PURE__ */ new Date()).getFullYear(),
					" SuaBet. Todos os direitos reservados."
				]
			})]
		})
	});
}
var Accordion = Root2;
var AccordionItem = import_react.forwardRef(({ className, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Item, {
	ref,
	className: cn("border-b", className),
	...props
}));
AccordionItem.displayName = "AccordionItem";
var AccordionTrigger = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Header, {
	className: "flex",
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Trigger2, {
		ref,
		className: cn("flex flex-1 items-center justify-between py-4 text-sm font-medium cursor-pointer transition-all hover:underline text-left [&[data-state=open]>svg]:rotate-180", className),
		...props,
		children: [children, /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ChevronDown, { className: "h-4 w-4 shrink-0 text-muted-foreground transition-transform duration-200" })]
	})
}));
AccordionTrigger.displayName = Trigger2.displayName;
var AccordionContent = import_react.forwardRef(({ className, children, ...props }, ref) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Content2, {
	ref,
	className: "overflow-hidden text-sm data-[state=closed]:animate-accordion-up data-[state=open]:animate-accordion-down",
	...props,
	children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: cn("pb-4 pt-0", className),
		children
	})
}));
AccordionContent.displayName = Content2.displayName;
function Hero() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
		id: "top",
		className: "relative overflow-hidden px-[20px] pb-14 pt-10 sm:px-6 sm:pt-16",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[420px] -translate-x-1/2 rounded-full bg-accent/12 blur-[120px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "relative mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2 lg:gap-14",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Entre para o outro lado do mercado" }) }),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 60,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 font-display text-[2.6rem] font-black uppercase leading-[0.94] tracking-[-0.02em] text-foreground sm:text-6xl lg:text-[4.2rem]",
							children: [
								"Seja dono da sua",
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
								/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "text-accent",
									children: "própria casa de apostas"
								})
							]
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
						delay: 120,
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
							children: "Entre no mercado bilionário das apostas online com uma estrutura completa para começar seu próprio projeto."
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-3 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg",
							children: "Tenha sua própria plataforma, personalize sua marca e comece sem precisar desenvolver tudo do zero."
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
						delay: 180,
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
								size: "xl",
								className: "sm:w-auto",
								children: "Quero minha casa de apostas"
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("ul", {
								className: "mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium text-muted-foreground",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-accent",
										children: "✓"
									}), " Pagamento único"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-accent",
										children: "✓"
									}), " Sem mensalidades"] }),
									/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
										className: "text-accent",
										children: "✓"
									}), " Acesso imediato"] })
								]
							})]
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 80,
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute inset-0 -z-10 rounded-3xl bg-accent/10 blur-3xl" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: ASSETS.art,
						alt: "SuaBet — plataforma de apostas completa",
						fetchPriority: "high",
						decoding: "async",
						className: "w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
					})]
				})
			})]
		})]
	});
}
function BenefitsBar() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
		className: "border-y border-border bg-card/60",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mx-auto grid w-full max-w-6xl grid-cols-2 gap-x-4 px-[20px] py-2 sm:px-6 lg:grid-cols-4",
			children: [
				{
					label: "Código-fonte completo",
					icon: "Code2"
				},
				{
					label: "100% personalizável",
					icon: "Palette"
				},
				{
					label: "Painel administrativo",
					icon: "LayoutDashboard"
				},
				{
					label: "Acesso imediato",
					icon: "Zap"
				}
			].map((i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenefitItem, { ...i }, i.label))
		})
	});
}
function Opportunity() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		className: "max-w-3xl",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "O outro lado" }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
				children: [
					"Você já conhece o mercado das apostas.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: "Agora conheça o lado de quem tem a plataforma."
					})
				]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-6 text-base leading-relaxed text-muted-foreground sm:text-lg",
				children: "Todos os dias milhares de pessoas acessam plataformas de apostas online. Mas existe uma estrutura inteira por trás de cada operação."
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-base leading-relaxed text-muted-foreground sm:text-lg",
				children: "Com a SuaBet, você começa com uma base já desenvolvida para construir e personalizar seu próprio projeto."
			})
		]
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
		delay: 80,
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
			className: "mt-10 border-l-2 border-accent pl-5 font-display text-2xl font-black uppercase leading-[1.05] tracking-tight text-foreground sm:text-4xl",
			children: ["Você ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
				className: "text-accent",
				children: "não precisa começar do zero."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-8",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
				size: "lg",
				children: "Quero começar meu projeto"
			})
		})]
	})] });
}
function ProductDemo() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "bg-card/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Veja por dentro" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
				children: "Uma estrutura completa na sua mão."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mt-10 grid items-center gap-10 lg:grid-cols-[1.4fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserMock, {
					src: ASSETS.panel,
					alt: "Painel administrativo SuaBet"
				})
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 80,
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "space-y-6",
					children: [
						{
							t: "Painel Administrativo",
							d: "Gestão centralizada da plataforma."
						},
						{
							t: "Personalização",
							d: "Adapte identidade, marca e elementos visuais."
						},
						{
							t: "Estrutura completa",
							d: "Comece com uma base já desenvolvida."
						}
					].map((p) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
						className: "border-l-2 border-accent/60 pl-5",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-lg font-bold text-foreground",
							children: p.t
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-1 text-sm text-muted-foreground",
							children: p.d
						})]
					}, p.t))
				})
			})]
		})]
	});
}
function Features() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "mx-auto max-w-3xl text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Funcionalidades" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
				children: [
					"Tudo que uma grande casa oferece.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: "Agora pode ser seu."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3",
			children: FEATURES.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i % 3 * 60,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(FeatureCard, { ...f })
			}, f.title))
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			className: "mt-12 text-center",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
				size: "lg",
				children: "Quero minha casa de apostas"
			})
		})
	] });
}
function WhyNotFromScratch() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "bg-card/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "max-w-3xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
					children: "Por que gastar tempo e dinheiro começando tudo do zero?"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "mt-10 grid gap-5 lg:grid-cols-2",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "h-full rounded-xl border border-border bg-background p-6 sm:p-8",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
						className: "text-sm font-extrabold uppercase tracking-[0.16em] text-muted-foreground",
						children: "Começar do zero"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 space-y-4",
						children: [
							"Desenvolvimento",
							"Design",
							"Versão mobile",
							"Painel administrativo",
							"Área de usuários",
							"Estrutura da plataforma",
							"Testes",
							"Personalização"
						].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CrossLine, { children: s }, s))
					})]
				}) }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: 80,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "h-full rounded-xl border border-accent/40 bg-background p-6 shadow-glow sm:p-8",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "text-sm font-extrabold uppercase tracking-[0.16em] text-accent",
							children: "Começar com a SuaBet"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
							className: "mt-6 space-y-4",
							children: [
								"Estrutura desenvolvida",
								"Painel administrativo",
								"Desktop + mobile",
								"Código-fonte",
								"Personalização",
								"Acesso imediato"
							].map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckLine, { children: s }, s))
						})]
					})
				})]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "mt-10",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-base text-muted-foreground sm:text-lg",
					children: "Comece com uma base pronta e concentre seus esforços em construir seu projeto."
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-7",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
						size: "lg",
						children: "Quero a estrutura completa"
					})
				})]
			})
		]
	});
}
function VisualProof() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "mx-auto max-w-3xl text-center",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "É isso que você recebe" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
				className: "mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
				children: [
					"Não é teoria.",
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "text-accent",
						children: "Veja a plataforma funcionando."
					})
				]
			})]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			delay: 60,
			className: "mt-12",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(BrowserMock, {
				src: ASSETS.panel,
				alt: "Plataforma SuaBet em funcionamento"
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			delay: 100,
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4",
				children: [
					"Painel administrativo",
					"Interface responsiva",
					"Personalizável",
					"Estrutura completa"
				].map((b) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "rounded-lg border border-border bg-card px-4 py-3 text-center text-xs font-semibold text-foreground sm:text-sm",
					children: b
				}, b))
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "mt-10 text-center font-display text-2xl font-black uppercase tracking-tight text-foreground sm:text-4xl",
				children: ["Sua marca. Seu projeto. ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
					className: "text-accent",
					children: "Sua plataforma."
				})]
			})]
		})
	] });
}
function SocialProof() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "bg-card/40",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
				children: "Quem decidiu entrar para o outro lado"
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-base text-muted-foreground sm:text-lg",
				children: "Veja relatos de quem começou a construir seu próprio projeto."
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-10 grid gap-4 sm:grid-cols-2",
			children: TESTIMONIALS.map((t, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: i % 2 * 60,
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(TestimonialCard, { item: t })
			}, t.name))
		})]
	});
}
function WhatYouGet() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Section, { children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "grid items-center gap-10 lg:grid-cols-2",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "min-w-0",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Seu acesso" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-4xl",
					children: "Tudo que você precisa para dar o primeiro passo."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
					className: "mt-8 space-y-4 rounded-xl border border-border bg-card p-6 sm:p-8",
					children: VALUE_STACK.map((v) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CheckLine, { children: v }, v))
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "mt-8",
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
						size: "lg",
						children: "Quero minha casa de apostas"
					})
				})
			]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			delay: 80,
			className: "min-w-0",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
				src: ASSETS.art,
				alt: "SuaBet — estrutura completa",
				loading: "lazy",
				decoding: "async",
				className: "w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
			})
		})]
	}) });
}
function PriceBlock({ cta = "Quero minha casa de apostas", note = "Acesso liberado após a confirmação do pagamento." }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-2xl border border-accent/40 bg-card p-6 text-center shadow-glow sm:p-10",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
				className: "text-base text-muted-foreground line-through sm:text-lg",
				children: ["De ", PRICE.from]
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-3 text-xs font-extrabold uppercase tracking-[0.24em] text-accent sm:text-sm",
				children: "Hoje por apenas"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-2 font-display text-[3.4rem] font-black leading-none tracking-[-0.03em] text-accent sm:text-8xl",
				children: PRICE.now
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs font-extrabold uppercase tracking-[0.18em] text-foreground sm:text-sm",
				children: "Pagamento único · Sem mensalidades"
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-7",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
					size: "xl",
					children: cta
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "mt-4 text-xs text-muted-foreground sm:text-sm",
				children: note
			})
		]
	});
}
function ValueAnchor() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "bg-card/40",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "max-w-3xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
					children: "Quanto custaria desenvolver tudo isso do zero?"
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "mt-8 grid grid-cols-2 gap-3 lg:grid-cols-3",
				children: [
					"Desenvolvimento",
					"Design",
					"Painel administrativo",
					"Mobile",
					"Personalização",
					"Infraestrutura de projeto"
				].map((c, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
					delay: i % 3 * 50,
					children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "h-full rounded-lg border border-border bg-background px-4 py-5 text-sm font-semibold text-foreground sm:text-base",
						children: c
					})
				}, c))
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				className: "mt-10",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "max-w-2xl text-lg font-bold text-foreground sm:text-2xl",
					children: "Você não precisa começar pagando por todo esse desenvolvimento."
				})
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 60,
				className: "mx-auto mt-10 max-w-2xl",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(PriceBlock, {})
			})
		]
	});
}
function OfferBlock() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		id: "oferta",
		className: "border-y border-accent/20 bg-secondary px-[20px] py-16 sm:px-6 sm:py-24",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "mx-auto grid w-full max-w-6xl items-center gap-10 lg:grid-cols-2",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
				className: "min-w-0",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
						className: "font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
						children: [
							"Seu primeiro passo para entrar nesse mercado",
							" ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-accent",
								children: "começa aqui."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-5 text-base text-muted-foreground sm:text-lg",
						children: "Tenha acesso à estrutura SuaBet e comece seu próprio projeto sem desenvolver tudo do zero."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap items-end gap-4",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
							className: "text-lg text-muted-foreground line-through",
							children: ["De ", PRICE.from]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "font-display text-5xl font-black leading-none text-accent sm:text-6xl",
							children: PRICE.now
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-xs font-extrabold uppercase tracking-[0.18em] text-foreground sm:text-sm",
						children: "Pagamento único • Sem mensalidades"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
							size: "xl",
							children: "Sim, quero começar agora"
						})
					})
				]
			}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
				delay: 80,
				className: "min-w-0",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: ASSETS.art,
					alt: "Oferta SuaBet",
					loading: "lazy",
					decoding: "async",
					className: "w-full drop-shadow-[0_30px_60px_rgba(0,0,0,0.6)]"
				})
			})]
		})
	});
}
function FAQ() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		id: "faq",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "max-w-2xl",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Tag, { children: "Dúvidas" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
				className: "mt-5 font-display text-3xl font-black uppercase leading-[1.02] tracking-tight text-foreground sm:text-5xl",
				children: "Perguntas frequentes"
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Reveal, {
			delay: 60,
			className: "mt-10",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Accordion, {
				type: "single",
				collapsible: true,
				className: "w-full",
				children: FAQS.map((f, i) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(AccordionItem, {
					value: `item-${i}`,
					className: "border-border",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionTrigger, {
						className: "py-5 text-left text-base font-bold text-foreground hover:text-accent sm:text-lg",
						children: f.q
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(AccordionContent, {
						className: "text-sm leading-relaxed text-muted-foreground sm:text-base",
						children: f.a
					})]
				}, f.q))
			})
		})]
	});
}
function FinalCTA() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Section, {
		className: "relative overflow-hidden text-center",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent/10 blur-[130px]" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Reveal, {
			className: "relative",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "text-xs font-extrabold uppercase tracking-[0.22em] text-muted-foreground sm:text-sm",
					children: "Você já conhece um lado desse mercado."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h2", {
					className: "mx-auto mt-5 max-w-4xl font-display text-4xl font-black uppercase leading-[0.95] tracking-[-0.02em] text-foreground sm:text-7xl",
					children: [
						"Agora é hora de",
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("br", {}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
							className: "text-accent",
							children: "conhecer o outro."
						})
					]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-6 text-base text-muted-foreground sm:text-lg",
					children: "Comece seu próprio projeto com uma estrutura completa."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 flex flex-wrap items-end justify-center gap-4",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("span", {
						className: "text-lg text-muted-foreground line-through",
						children: ["De ", PRICE.from]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
						className: "font-display text-6xl font-black leading-none text-accent sm:text-7xl",
						children: PRICE.now
					})]
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mx-auto mt-9 max-w-xl",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CTAButton, {
						size: "xl",
						children: "Quero minha casa de apostas"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-xs text-muted-foreground sm:text-sm",
						children: "Pagamento único • Sem mensalidades • Acesso imediato"
					})]
				})
			]
		})]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "min-h-screen bg-background pb-20 lg:pb-0",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteHeader, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("main", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Hero, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(BenefitsBar, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Opportunity, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ProductDemo, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Features, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhyNotFromScratch, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(VisualProof, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SocialProof, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(WhatYouGet, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ValueAnchor, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(OfferBlock, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FAQ, {}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FinalCTA, {})
			] }),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(SiteFooter, {}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)(StickyCTA, {})
		]
	});
}
//#endregion
export { Index as component };
