"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  Monitor,
  Settings,
  Zap,
  Shield,
  Linkedin,
  Github,
  Menu,
  X,
  CheckCircle,
  MessageCircle,
  Phone,
  ArrowRight,
  AlertCircle,
  Clock,
  DollarSign,
  CalendarDays,
  Info,
  Check,
  MessageSquare,
  Search,
  Code,
  Rocket,
  Mail,
  ChevronDown,
  Star,
  Users,
  Briefcase,
  TrendingUp,
  Globe,
  HelpCircle,
  Layout,
  Palette,
  Smartphone,
  Eye,
  FileText,
  Brain,
  Sparkles,
  ExternalLink,
} from "lucide-react";

/* ============================================
   CONSTANTS
   ============================================ */

const WHATSAPP_NUMBER = "5511947374151";
const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
  "Olá Raphael, preciso de uma solução de software"
);
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=`;
const LINKEDIN_URL =
  "https://www.linkedin.com/in/raphael-freitas-dos-santos-a42704260/";
const GITHUB_URL = "https://github.com/Raphaeljdk";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
  { label: "Projetos", href: "#projetos" },
  { label: "Calculadora", href: "#calculadora" },
  { label: "Garantia", href: "#garantia" },
  { label: "Contato", href: "#contato" },
];

const SERVICES = [
  {
    icon: Monitor,
    title: "Sites Web",
    description:
      "Criação de sites institucionais, landing pages e portais sob medida para sua empresa. Design responsivo e otimizado para conversão.",
  },
  {
    icon: Settings,
    title: "Sistemas Web",
    description:
      "Sistemas web automatizados para controle financeiro, estoque, agendamento online e gestão completa do seu negócio — com automação integrada.",
  },
  {
    icon: Zap,
    title: "Automações Python",
    description:
      "Robôs inteligentes que eliminam tarefas repetitivas, processam dados, geram relatórios e integram seus sistemas.",
  },
];

const STEPS = [
  "Você nos conta o problema",
  "Analisamos e propomos a solução",
  "Desenvolvemos com transparência",
  "Você recebe tudo funcionando",
];

const STEP_ICONS = [MessageSquare, Search, Code, Rocket];

const TOOLTIP_TEXTS: Record<string, string> = {
  hours:
    "Conte o tempo gasto com planilhas manuais, envios repetitivos de e-mails, cadastros, relatórios ou qualquer tarefa que você faz igual todos os dias. Ex: preencher 3 horas copiando dados de uma planilha para outra.",
  days:
    "Quantos dias por semana você repete essas mesmas tarefas manuais? Considere a frequência real — se faz segunda a sexta, marque 5.",
  cost:
    'Divida seu salário mensal pelas horas trabalhadas por mês para descobrir o valor da sua hora. Exemplo: R$ 5.000 ÷ 176h = R$ 28,40/h. Ou use o valor que você cobra por hora de serviço.',
};

const FIELD_HELPERS: Record<string, string> = {
  hours: "Tempo gasto com tarefas repetitivas e manuais que poderiam ser automatizadas",
  days: "Quantos dias por semana essas tarefas são realizadas",
  cost: "Valor da sua hora de trabalho (salário mensal ÷ horas/mês)",
};

const STEP_LABELS = [
  { num: 1, title: "Tempo diário", short: "Horas" },
  { num: 2, title: "Frequência", short: "Dias" },
  { num: 3, title: "Custo/hora", short: "R$" },
];

const STATS = [
  { icon: Briefcase, value: 8, suffix: "+", label: "Projetos Desenvolvidos" },
  { icon: Star, value: 100, suffix: "%", label: "Comprometimento" },
  { icon: TrendingUp, value: 3, suffix: "+", label: "Anos de Experiência" },
  { icon: Globe, value: 24, suffix: "/7", label: "Disponibilidade" },
];

const TECH_STACK = [
  { name: "Python", color: "#3776AB" },
  { name: "React", color: "#61DAFB" },
  { name: "Next.js", color: "#000000" },
  { name: "TypeScript", color: "#3178C6" },
  { name: "PostgreSQL", color: "#4169E1" },
  { name: "Tailwind", color: "#06B6D4" },
];

const PROJECT_SHOWCASE = {
  title: "Study AI",
  tagline: "Seu Sensei Pessoal com Inteligência Evolutiva",
  description: "Uma plataforma de IA que vai além do simples chat. O Sensei lembra de cada conversa, evolui com você e ensina com profundidade — sobre qualquer assunto.",
  launched: "28/07/2025",
  url: "https://study-ai-nine-xi.vercel.app",
  features: [
    {
      icon: Brain,
      title: "Memória Persistente",
      desc: "Lembra de cada conversa e aprendizado. Quanto mais você interage, mais ele se adapta.",
    },
    {
      icon: TrendingUp,
      title: "Inteligência Evolutiva",
      desc: 'Comece como "Aprendiz" e avance até "Transcendente". Cada interação eleva seu nível.',
    },
    {
      icon: Globe,
      title: "Respostas Universais",
      desc: "Filosofia, tecnologia, ciência, arte ou vida — respostas profundas e personalizadas.",
    },
    {
      icon: Sparkles,
      title: "Método Sensei",
      desc: "Explicação → Exemplo → Reflexão. Termina com uma pergunta que instiga o pensamento crítico.",
    },
  ],
  tech: ["Next.js 14", "Prisma ORM", "Neon DB", "NextAuth.js", "ZAI API", "Tailwind CSS"],
  stats: [
    { value: "IA Evolutiva", label: "Sistema" },
    { value: "Memória", label: "Persistente" },
    { value: "Universal", label: "Conhecimento" },
  ],
};

const WEB_SERVICES = [
  {
    icon: Layout,
    title: "Sites Institucionais",
    desc: "Sites profissionais que transmitem credibilidade e confiança para sua empresa. Design moderno, rápido e otimizado para Google.",
  },
  {
    icon: FileText,
    title: "Landing Pages",
    desc: "Páginas de alta conversão para campanhas, lançamentos e captação de leads. Foco total em resultado.",
  },
  {
    icon: Palette,
    title: "Design Responsivo",
    desc: "Todos os sites funcionam perfeitamente em celular, tablet e computador. Experiência impecável em qualquer tela.",
  },
  {
    icon: Smartphone,
    title: "Integração WhatsApp",
    desc: "Botões de contato, chat automático e integração direta com WhatsApp para facilitar a comunicação com seus clientes.",
  },
  {
    icon: Eye,
    title: "Otimizado para SEO",
    desc: "Técnicas de posicionamento para que seu site seja encontrado no Google por clientes que buscam seus serviços.",
  },
  {
    icon: Settings,
    title: "Sistemas Web Automatizados",
    desc: "Sistemas completos com automação: controle de estoque, agendamento, financeiro e muito mais — tudo integrado.",
  },
];


const FAQ_ITEMS = [
  {
    q: "Quanto tempo leva para desenvolver um projeto?",
    a: "Depende da complexidade. Um site institucional leva de 7 a 15 dias úteis. Sistemas web automatizados de 3 a 8 semanas. Na primeira conversa, definimos um cronograma claro com entregas parciais.",
  },
  {
    q: "Vocês oferecem suporte após a entrega?",
    a: "Sim. Todos os projetos incluem 30 dias de suporte gratuito. Após esse período, oferecemos planos de manutenção mensal para garantir que tudo continue funcionando perfeitamente.",
  },
  {
    q: "Quanto custa um projeto?",
    a: "Cada projeto é orçado de forma personalizada. O valor depende do escopo, funcionalidades e tempo de desenvolvimento. Solicite um orçamento gratuito pelo WhatsApp — sem compromisso.",
  },
  {
    q: "Preciso ter conhecimento técnico?",
    a: "Não. Nós cuidamos de toda a parte técnica. Você só precisa nos contar o que precisa, e nós entregamos a solução pronta para usar, com treinamento incluso.",
  },
  {
    q: "Vocês trabalham com quais tecnologias?",
    a: "Trabalhamos com Python, React, Next.js, TypeScript, PostgreSQL, Tailwind CSS e outras tecnologias modernas. Escolhemos a melhor stack para cada projeto.",
  },
];

const PHONE_DISPLAY = "(11) 94737-4151";
const EMAIL_DISPLAY = "raphaelfreitasdossantos651@gmail.com";

/* ============================================
   INTERSECTION OBSERVER HOOK
   Enhanced with circle-reveal observer
   ============================================ */

function useSectionReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            sectionObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );

    el.querySelectorAll(".reveal-section").forEach((s) =>
      sectionObserver.observe(s)
    );

    const circleObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("circle-visible");
            circleObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.3 }
    );

    el.querySelectorAll(".reveal-circle").forEach((s) =>
      circleObserver.observe(s)
    );

    return () => {
      sectionObserver.disconnect();
      circleObserver.disconnect();
    };
  }, []);

  return ref;
}

/* ============================================
   RIPPLE EFFECT
   ============================================ */

function createRipple(e: React.MouseEvent<HTMLElement>) {
  const btn = e.currentTarget;
  const rect = btn.getBoundingClientRect();
  const size = Math.max(rect.width, rect.height) * 2;
  const x = e.clientX - rect.left - size / 2;
  const y = e.clientY - rect.top - size / 2;

  const ripple = document.createElement("span");
  ripple.className = "btn-ripple";
  ripple.style.width = ripple.style.height = `${size}px`;
  ripple.style.left = `${x}px`;
  ripple.style.top = `${y}px`;

  btn.appendChild(ripple);
  ripple.addEventListener("animationend", () => ripple.remove());
}

/* ============================================
   3D CARD TILT (mouse move)
   Elastic return via CSS transition.
   ============================================ */

function useCardTilt() {
  const handleMouseMove = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      const card = e.currentTarget;
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;

      const rotateX = ((y - centerY) / centerY) * -4;
      const rotateY = ((x - centerX) / centerX) * 4;

      card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
    },
    []
  );

  const handleMouseLeave = useCallback(
    (e: React.MouseEvent<HTMLDivElement>) => {
      e.currentTarget.style.transform = "";
    },
    []
  );

  return { handleMouseMove, handleMouseLeave };
}

/* ============================================
   ANIMATED COUNTER HOOK
   ============================================ */

function useCountUp(target: number, duration = 1500) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          const start = performance.now();
          const step = (now: number) => {
            const elapsed = now - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, duration]);

  return { count, ref };
}

/* ============================================
   PAGE SCROLL PROGRESS
   ============================================ */

function PageProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? (scrollTop / docHeight) * 100 : 0);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(update);
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <div
      className="page-progress"
      style={{ width: `${Math.min(progress, 100)}%` }}
      aria-hidden="true"
    />
  );
}

/* ============================================
   PARALLAX DECORATIVE ELEMENTS
   ============================================ */

function ParallaxElements() {
  useEffect(() => {
    const els = document.querySelectorAll(".parallax-element");
    let ticking = false;

    const onScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          const scrollY = window.scrollY;
          els.forEach((el) => {
            const speed = parseFloat(
              (el as HTMLElement).dataset.speed || "0.1"
            );
            (el as HTMLElement).style.transform = `translateY(${scrollY * speed}px)`;
          });
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return null;
}

/* ============================================
   HEADER (debounced scroll)
   ============================================ */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    let ticking = false;
    let debounceTimer: ReturnType<typeof setTimeout> | null = null;

    const handleScroll = () => {
      if (debounceTimer) clearTimeout(debounceTimer);
      debounceTimer = setTimeout(() => {
        if (!ticking) {
          requestAnimationFrame(() => {
            setScrolled(window.scrollY > 50);
            const ids = NAV_LINKS.map((l) => l.href.replace("#", ""));
            for (let i = ids.length - 1; i >= 0; i--) {
              const el = document.getElementById(ids[i]);
              if (el && el.getBoundingClientRect().top <= 120) {
                setActiveSection(ids[i]);
                break;
              }
            }
            ticking = false;
          });
          ticking = true;
        }
      }, 10);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (debounceTimer) clearTimeout(debounceTimer);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const scrollTo = useCallback((href: string) => {
    setMobileOpen(false);
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "header-glass" : "bg-[#080808]"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 lg:px-8 h-16">
          <a
            href="#inicio"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#inicio");
            }}
            className="text-fc-white text-xl font-bold tracking-tight relative z-10"
          >
            Freitas<span className="text-fc-red">.corp</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive =
                activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`nav-link-desktop ${isActive ? "is-active" : ""}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            className="md:hidden text-fc-white p-2 -mr-2 relative z-10 hover:text-fc-red transition-colors duration-200"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6" strokeWidth={1.5} />
          </button>
        </div>
      </header>

      <div
        className="mobile-overlay"
        data-open={mobileOpen ? "true" : "false"}
      >
        <button
          className="absolute top-4 right-6 text-fc-white/50 hover:text-fc-white p-2 transition-colors duration-200"
          onClick={() => setMobileOpen(false)}
          aria-label="Fechar menu"
        >
          <X className="w-7 h-7" strokeWidth={1.5} />
        </button>
        <nav className="flex flex-col items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={`nav-link-mobile ${isActive ? "is-active" : ""}`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      </div>
    </>
  );
}

/* ============================================
   HERO SECTION
   Particles, cursor glow, parallax elements,
   gradient text.
   ============================================ */

function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const glow = glowRef.current;
    if (!hero || !glow) return;

    const handleMove = (e: MouseEvent) => {
      const rect = hero.getBoundingClientRect();
      glow.style.left = `${e.clientX - rect.left - 150}px`;
      glow.style.top = `${e.clientY - rect.top - 150}px`;
    };

    hero.addEventListener("mousemove", handleMove);
    return () => hero.removeEventListener("mousemove", handleMove);
  }, []);

  const scrollTo = useCallback((href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section ref={heroRef} id="inicio" className="hero-section">
      {/* Particle system */}
      <div className="hero-particles" aria-hidden="true">
        {Array.from({ length: 12 }).map((_, i) => (
          <div
            key={i}
            className="hero-particle"
            style={{
              width: `${200 + (i % 5) * 100}px`,
              height: `${200 + (i % 5) * 100}px`,
              top: `${10 + (i * 7) % 60}%`,
              left: `${5 + (i * 13) % 80}%`,
              opacity: `${0.05 + (i % 3) * 0.05}`,
            }}
          />
        ))}
      </div>

      {/* Cursor glow */}
      <div ref={glowRef} className="hero-cursor-glow" aria-hidden="true" />

      {/* Parallax decorative elements */}
      <div
        className="parallax-element"
        data-speed="0.03"
        style={{
          position: "absolute",
          top: "20%",
          left: "10%",
          width: "6px",
          height: "6px",
          borderRadius: "50%",
          background: "rgba(255,255,255,0.08)",
        }}
        aria-hidden="true"
      />
      <div
        className="parallax-element"
        data-speed="-0.05"
        style={{
          position: "absolute",
          top: "60%",
          right: "15%",
          width: "40px",
          height: "1px",
          background: "rgba(255,255,255,0.06)",
          transform: "rotate(45deg)",
        }}
        aria-hidden="true"
      />
      <div
        className="parallax-element"
        data-speed="0.04"
        style={{
          position: "absolute",
          top: "75%",
          left: "25%",
          width: "1px",
          height: "30px",
          background: "rgba(255,255,255,0.05)",
        }}
        aria-hidden="true"
      />
      <div
        className="parallax-element"
        data-speed="-0.03"
        style={{
          position: "absolute",
          top: "30%",
          right: "30%",
          width: "8px",
          height: "8px",
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.06)",
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-3xl">
        <div
          className="hero-chip mb-8 animate-fade-in"
          style={{ animationDelay: "0.15s" }}
        >
          <span className="chip-dot" />
          <span className="text-fc-gray-light text-sm font-medium">
            Software sob medida para seu negócio
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-6xl font-bold text-fc-white leading-[1.06] tracking-[-0.04em] mb-6 animate-reveal-up"
          style={{ animationDelay: "0.25s" }}
        >
          <span className="gradient-text-hero">
            Transformamos Problemas em
          </span>{" "}
          <span className="hero-accent text-fc-red">
            Soluções Inteligentes
          </span>
        </h1>

        <p
          className="text-lg sm:text-xl text-fc-gray-text mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.55s" }}
        >
          Sites, sistemas web automatizados e automações em Python para pequenas e micro
          empresas que querem crescer com tecnologia.
        </p>

        <div
          className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in"
          style={{ animationDelay: "0.75s" }}
        >
          <a
            href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={
              createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>
            }
          >
            <Phone className="w-5 h-5" strokeWidth={2} />
            Falar com Especialista
            <ArrowRight className="w-4 h-4 opacity-50" />
          </a>
          <button
            onClick={(e) => {
              createRipple(e as unknown as React.MouseEvent<HTMLElement>);
              scrollTo("#servicos");
            }}
            className="btn btn-outline"
          >
            Ver Soluções
          </button>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   WEB DEVELOPMENT SHOWCASE SECTION
   Sites, Landing Pages, Sistemas
   ============================================ */

function WebDevSection() {
  const siteMsg = encodeURIComponent("Olá Raphael! Gostaria de criar um site para minha empresa.");
  const systemMsg = encodeURIComponent("Olá Raphael! Gostaria de criar um sistema web automatizado para minha empresa.");
  const autoMsg = encodeURIComponent("Olá Raphael! Preciso automatizar tarefas do meu negócio.");

  return (
    <section className="webdev-section">
      <div className="max-w-5xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-12">
          <span className="section-icon-wrap">
            <Monitor className="section-icon" strokeWidth={1.5} />
          </span>
          <h2 className="section-heading">
            Precisa de um Site ou Sistema?
          </h2>
          <div className="section-accent-line" />
          <p className="webdev-subtitle">
            Criamos sites, landing pages e sistemas web automatizados sob medida. 
            Tudo o que sua empresa precisa para se destacar na internet e otimizar seus processos.
          </p>
        </div>

        {/* Services Grid */}
        <div className="webdev-grid">
          {WEB_SERVICES.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div key={idx} className="webdev-card" style={{ animationDelay: `${idx * 80}ms` }}>
                <div className="webdev-card-icon">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="webdev-card-title">{item.title}</h3>
                <p className="webdev-card-desc">{item.desc}</p>
              </div>
            );
          })}
        </div>

        {/* CTAs */}
        <div className="webdev-ctas">
          <a
            href={`${WHATSAPP_BASE_URL}${siteMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-primary"
            onClick={createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          >
            <Monitor className="w-5 h-5" strokeWidth={2} />
            Quero Criar um Site
            <ArrowRight className="w-4 h-4 opacity-50" />
          </a>
          <a
            href={`${WHATSAPP_BASE_URL}${systemMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
            onClick={createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          >
            <Settings className="w-5 h-5" strokeWidth={2} />
            Quero um Sistema Web
            <ArrowRight className="w-4 h-4 opacity-50" />
          </a>
          <a
            href={`${WHATSAPP_BASE_URL}${autoMsg}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-whatsapp"
            onClick={createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>}
          >
            <Zap className="w-5 h-5" strokeWidth={2} />
            Quero Automatizar
            <ArrowRight className="w-4 h-4 opacity-50" />
          </a>
        </div>

        {/* Trust note */}
        <div className="webdev-trust">
          <CheckCircle className="w-4 h-4 text-fc-whatsapp flex-shrink-0" strokeWidth={2} />
          <span>Orçamento gratuito e sem compromisso — converse conosco pelo WhatsApp</span>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   TRUST BAR — Stats + Tech Stack
   ============================================ */

function StatCard({ stat, index }: { stat: (typeof STATS)[0]; index: number }) {
  const { count, ref } = useCountUp(stat.value, 1500 + index * 200);
  const Icon = stat.icon;
  return (
    <div
      className="reveal-section stat-card"
      style={{ "--reveal-delay": `${index * 100}ms` } as React.CSSProperties}
      ref={ref}
    >
      <div className="stat-icon-ring">
        <Icon className="w-5 h-5 text-fc-red" strokeWidth={1.5} />
      </div>
      <p className="stat-value">
        {count}
        <span className="stat-suffix">{stat.suffix}</span>
      </p>
      <p className="stat-label">{stat.label}</p>
    </div>
  );
}

function TrustBarSection() {
  return (
    <section className="py-16 px-6 bg-fc-white border-b border-gray-100/80">
      <div className="max-w-6xl mx-auto">
        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 mb-12">
          {STATS.map((stat, idx) => (
            <StatCard key={stat.label} stat={stat} index={idx} />
          ))}
        </div>
        {/* Tech stack */}
        <div className="reveal-section text-center">
          <p className="trust-label mb-4">Tecnologias que utilizamos</p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <span
                key={tech.name}
                className="tech-badge"
              >
                <span
                  className="tech-dot"
                  style={{ background: tech.color }}
                />
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   SERVICES SECTION
   ============================================ */

function ServiceCard({
  service,
  index,
}: {
  service: (typeof SERVICES)[0];
  index: number;
}) {
  const { handleMouseMove, handleMouseLeave } = useCardTilt();

  return (
    <div
      className="reveal-section service-card group"
      style={{ "--reveal-delay": `${index * 140}ms` } as React.CSSProperties}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Diagonal shimmer layer */}
      <div className="card-shimmer diagonal-shimmer" />
      <service.icon
        className="card-icon w-12 h-12 text-fc-red mb-6 relative z-10"
        strokeWidth={1.5}
      />
      <h3 className="text-xl font-bold text-fc-black mb-4 tracking-[-0.02em] relative z-10">
        {service.title}
      </h3>
      <p className="text-fc-gray-text leading-relaxed text-[0.9375rem] relative z-10">
        {service.description}
      </p>
    </div>
  );
}

function ServicesSection() {
  return (
    <section id="servicos" className="py-[var(--section-py)] px-6 bg-fc-white">
      <div className="max-w-6xl mx-auto">
        <div className="reveal-section text-center mb-16">
          <h2 className="section-heading">
            O Que Podemos Fazer Pelo Seu Negócio
          </h2>
          <div className="section-accent-line" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger">
          {SERVICES.map((service, idx) => (
            <ServiceCard key={idx} service={service} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   COUNT-UP ANIMATION
   ============================================ */

function CountUp({
  value,
  suffix = "",
  prefix = "",
  decimals = 1,
}: {
  value: string;
  suffix?: string;
  prefix?: string;
  decimals?: number;
}) {
  const [display, setDisplay] = useState(value);
  const prevValue = useRef(value);

  useEffect(() => {
    const start = parseFloat(prevValue.current.replace(",", ".")) || 0;
    const end = parseFloat(value.replace(",", ".")) || 0;
    const duration = 600;
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = start + (end - start) * eased;
      setDisplay(current.toFixed(decimals).replace(".", ","));
      if (progress < 1) requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
    prevValue.current = value;
  }, [value, decimals]);

  return (
    <span className="count-up-value">
      {prefix}{display}{suffix}
    </span>
  );
}

/* ============================================
   CALCULATOR SECTION
   Enhanced: currency mask, tooltips, validation
   success states, skeleton loading, count-up,
   tactile button, negative prevention, micro-toast,
   accessibility.
   ============================================ */

function ProjectShowcaseSection() {
  return (
    <section id="projetos" className="py-[var(--section-py)] px-6 bg-fc-washi reveal-section">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12">
          <span className="project-launch-badge">Lançado em Julho 2025</span>
          <h2 className="section-heading">{PROJECT_SHOWCASE.title}</h2>
          <div className="section-accent-line" />
          <p className="project-tagline">{PROJECT_SHOWCASE.tagline}</p>
        </div>

        <div className="project-hero-card">
          <div className="project-hero-content">
            <p className="project-description">{PROJECT_SHOWCASE.description}</p>
            <div className="project-stats-row">
              {PROJECT_SHOWCASE.stats.map((stat, i) => (
                <div key={i} className="project-stat">
                  <span className="project-stat-value">{stat.value}</span>
                  <span className="project-stat-label">{stat.label}</span>
                </div>
              ))}
            </div>
            <div className="project-tech-badges">
              {PROJECT_SHOWCASE.tech.map((t, i) => (
                <span key={i} className="project-tech-badge">{t}</span>
              ))}
            </div>
          </div>
        </div>

        <div className="project-features-grid">
          {PROJECT_SHOWCASE.features.map((feat, i) => {
            const Icon = feat.icon;
            return (
              <div key={i} className="project-feature-card">
                <div className="project-feature-icon">
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <h3 className="project-feature-title">{feat.title}</h3>
                <p className="project-feature-desc">{feat.desc}</p>
              </div>
            );
          })}
        </div>

        <div className="project-cta-row">
          <a href={PROJECT_SHOWCASE.url} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            <ExternalLink className="w-5 h-5" strokeWidth={2} />
            Acessar Study AI
            <ArrowRight className="w-4 h-4 opacity-50" />
          </a>
          <span className="project-cta-note">Crie sua conta gratuitamente e comece sua jornada</span>
        </div>
      </div>
    </section>
  );
}

function CalculatorSection() {
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [costDisplay, setCostDisplay] = useState("");
  const [costRaw, setCostRaw] = useState<number>(0);
  const [result, setResult] = useState<{
    hours: number;
    money: number;
  } | null>(null);
  const [error, setError] = useState(false);
  const [errorFields, setErrorFields] = useState<string[]>([]);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showSkeleton, setShowSkeleton] = useState(false);
  const [tooltipVisible, setTooltipVisible] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState("");
  const [btnState, setBtnState] = useState<
    "idle" | "pressing" | "rebounding"
  >("idle");

  const [dailyTasks, setDailyTasks] = useState("");

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastMessage(""), 2500);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showTooltip = useCallback((id: string) => setTooltipVisible(id), []);
  const hideTooltip = useCallback(() => setTooltipVisible(null), []);
  const toggleTooltip = useCallback((id: string) => {
    setTooltipVisible((prev) => (prev === id ? null : id));
  }, []);

  const formatBRL = (cents: number): string => {
    return `R$ ${(cents / 100).toFixed(2).replace(".", ",")}`;
  };

  const parseBRL = (formatted: string): number => {
    return parseInt(formatted.replace(/[^\d]/g, "")) || 0;
  };

  const isFieldValid = (value: string): boolean => {
    const num = parseFloat(value);
    return !isNaN(num) && num > 0;
  };

  const sanitizeValue = (
    value: string,
    setter: (v: string) => void,
    fieldName: string
  ): boolean => {
    const num = parseFloat(value);
    if (num < 0) {
      setter("0");
      showToast(`Valor de ${fieldName} ajustado automaticamente para zero`);
      return true;
    }
    return false;
  };

  const clearError = useCallback(() => {
    if (error) setError(false);
  }, [error]);

  /* Progress: how many fields are filled */
  const filledCount = [
    isFieldValid(hoursPerDay),
    isFieldValid(daysPerWeek),
    costRaw > 0,
  ].filter(Boolean).length;

  const calculate = useCallback(() => {
    const h = parseFloat(hoursPerDay);
    const d = parseFloat(daysPerWeek);
    const c = costRaw;

    setHasInteracted(true);

    const missing: string[] = [];
    if (!h || h <= 0) missing.push("horas por dia");
    if (!d || d <= 0) missing.push("dias por semana");
    if (!c || c <= 0) missing.push("custo por hora");

    if (missing.length > 0) {
      setError(true);
      setErrorFields(missing);
      setResult(null);
      return;
    }

    setError(false);
    setErrorFields([]);
    setShowSkeleton(true);
    setResult(null);

    setTimeout(() => {
      const hoursMonth = h * d * 4.33;
      const moneyMonth = hoursMonth * c;
      setResult({ hours: hoursMonth, money: moneyMonth });
      setShowSkeleton(false);
    }, 600);
  }, [hoursPerDay, daysPerWeek, costRaw]);

  const handleCalcClick = (e: React.MouseEvent<HTMLElement>) => {
    createRipple(e);
    setBtnState("pressing");
    setTimeout(() => setBtnState("rebounding"), 100);
    setTimeout(() => {
      setBtnState("idle");
      calculate();
    }, 250);
  };

  const dynamicWhatsAppMsg = encodeURIComponent(
    `Olá Raphael! Com uma automação eu economizaria R$ ${result?.money.toFixed(2).replace(".", ",")} por mês (R$ ${(result?.money ? result.money * 12 : 0).toFixed(2).replace(".", ",")}/ano).${dailyTasks ? `\n\nNo meu dia a dia eu faço:\n${dailyTasks}` : ""} Gostaria de saber mais.`
  );

  return (
    <section id="calculadora" className="py-[var(--section-py)] px-6 bg-fc-gray">
      <div className="max-w-2xl mx-auto">
        <div className="reveal-section text-center mb-12">
          <h2 className="section-heading">
            Descubra Quanto Tempo e Dinheiro Você Perde
          </h2>
          <div className="section-accent-line" />
          <p className="text-fc-gray-text text-lg mt-5">
            Responda 3 perguntas simples e veja o impacto real de automatizar
            suas tarefas repetitivas.
          </p>
        </div>

        <div className="reveal-section calc-card">
          {/* ── Progress Bar ── */}
          <div className="calc-progress" role="progressbar" aria-valuenow={filledCount} aria-valuemin={0} aria-valuemax={3}>
            <div className="calc-progress-header">
              <span className="calc-progress-label">Progresso</span>
              <span className="calc-progress-count">
                {filledCount}<span className="calc-progress-total"> / 3 campos</span>
              </span>
            </div>
            <div className="calc-progress-track">
              <div className="calc-progress-fill" style={{ width: `${(filledCount / 3) * 100}%` }} />
            </div>
            <div className="calc-progress-steps">
              {STEP_LABELS.map((step, i) => (
                <span key={step.num} className={`calc-progress-dot ${filledCount > i ? "active" : ""}`}>
                  <span className="calc-progress-dot-inner" />
                </span>
              ))}
            </div>
          </div>

          {/* ── Intro card ── */}
          <div className="calc-intro">
            <p className="calc-intro-highlight">
              <MessageSquare className="calc-intro-icon" strokeWidth={2} />
              Descreva suas tarefas do dia a dia e receba uma análise personalizada
            </p>
            <p className="calc-intro-sub">
              Quanto tempo você gasta com tarefas manuais e repetitivas? Conte-nos o que você faz no seu cotidiano para que possamos pensar na melhor solução de automação para você.
            </p>
            <div className="calc-textarea-wrapper">
              <textarea
                id="daily-tasks"
                className="calc-textarea"
                rows={4}
                placeholder="Ex: Toda manhã copio dados de planilhas para enviar por e-mail, faço relatórios manuais no Excel, cadastro clientes um por um no sistema, verificaro estoque manualmente..."
                value={dailyTasks}
                onChange={(e) => setDailyTasks(e.target.value)}
                maxLength={500}
              />
              <span className="calc-textarea-count">{dailyTasks.length}/500</span>
            </div>
          </div>

          <div>
            {/* ══════ FIELD 1 — Hours per day ══════ */}
            <div
              className={`calc-field ${
                error && hasInteracted && errorFields.includes("horas por dia") ? "has-error" : ""
              } ${
                isFieldValid(hoursPerDay) && hoursPerDay !== "" ? "is-valid" : ""
              }`}
            >
              <label htmlFor="hours-per-day" className="calc-label">
                <span className="calc-step-badge">1</span>
                <Clock className="label-icon" strokeWidth={2} />
                <span className="calc-label-text">
                  Horas gastas por dia com tarefas manuais
                </span>
                <span
                  className="tooltip-trigger"
                  onClick={() => toggleTooltip("hours")}
                  onMouseEnter={() => showTooltip("hours")}
                  onMouseLeave={() => hideTooltip()}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span
                    className={`tooltip-content ${
                      tooltipVisible === "hours" ? "visible" : ""
                    }`}
                  >
                    {TOOLTIP_TEXTS.hours}
                  </span>
                </span>
              </label>
              <p className="calc-helper">{FIELD_HELPERS.hours}</p>
              <div className="calc-input-wrapper">
                <input
                  id="hours-per-day"
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="Ex: 3"
                  value={hoursPerDay}
                  onChange={(e) => {
                    if (!sanitizeValue(e.target.value, setHoursPerDay, "horas")) {
                      clearError();
                      setHoursPerDay(e.target.value);
                    }
                  }}
                  className="calc-input"
                  aria-describedby="hours-help"
                />
                <span
                  className={`valid-check ${
                    isFieldValid(hoursPerDay) && hoursPerDay ? "show" : ""
                  }`}
                >
                  <Check strokeWidth={3} />
                </span>
              </div>
              <span id="hours-help" className="sr-only">
                Meia hora, 0.5
              </span>
            </div>

            {/* ══════ FIELD 2 — Days per week ══════ */}
            <div
              className={`calc-field ${
                error && hasInteracted && errorFields.includes("dias por semana") ? "has-error" : ""
              } ${
                isFieldValid(daysPerWeek) && daysPerWeek !== "" ? "is-valid" : ""
              }`}
            >
              <label htmlFor="days-per-week" className="calc-label">
                <span className="calc-step-badge">2</span>
                <CalendarDays className="label-icon" strokeWidth={2} />
                <span className="calc-label-text">
                  Dias por semana que realiza essas tarefas
                </span>
                <span
                  className="tooltip-trigger"
                  onClick={() => toggleTooltip("days")}
                  onMouseEnter={() => showTooltip("days")}
                  onMouseLeave={() => hideTooltip()}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span
                    className={`tooltip-content ${
                      tooltipVisible === "days" ? "visible" : ""
                    }`}
                  >
                    {TOOLTIP_TEXTS.days}
                  </span>
                </span>
              </label>
              <p className="calc-helper">{FIELD_HELPERS.days}</p>
              <div className="calc-input-wrapper">
                <input
                  id="days-per-week"
                  type="number"
                  min="1"
                  max="7"
                  step="1"
                  placeholder="Ex: 5"
                  value={daysPerWeek}
                  onChange={(e) => {
                    if (!sanitizeValue(e.target.value, setDaysPerWeek, "dias")) {
                      clearError();
                      setDaysPerWeek(e.target.value);
                    }
                  }}
                  className="calc-input"
                  aria-describedby="days-help"
                />
                <span
                  className={`valid-check ${
                    isFieldValid(daysPerWeek) && daysPerWeek ? "show" : ""
                  }`}
                >
                  <Check strokeWidth={3} />
                </span>
              </div>
              <span id="days-help" className="sr-only">
                De 1 a 7 dias por semana
              </span>
            </div>

            {/* ══════ FIELD 3 — Cost per hour ══════ */}
            <div
              className={`calc-field ${
                error && hasInteracted && errorFields.includes("custo por hora") ? "has-error" : ""
              } ${costRaw > 0 ? "is-valid" : ""}`}
            >
              <label htmlFor="cost-per-hour" className="calc-label">
                <span className="calc-step-badge">3</span>
                <DollarSign className="label-icon" strokeWidth={2} />
                <span className="calc-label-text">
                  Custo da hora de trabalho (R$)
                </span>
                <span
                  className="tooltip-trigger"
                  onClick={() => toggleTooltip("cost")}
                  onMouseEnter={() => showTooltip("cost")}
                  onMouseLeave={() => hideTooltip()}
                >
                  <Info className="w-3.5 h-3.5" />
                  <span
                    className={`tooltip-content ${
                      tooltipVisible === "cost" ? "visible" : ""
                    }`}
                  >
                    {TOOLTIP_TEXTS.cost}
                  </span>
                </span>
              </label>
              <p className="calc-helper">{FIELD_HELPERS.cost}</p>
              <div className="calc-input-wrapper">
                <input
                  id="cost-per-hour"
                  type="text"
                  inputMode="decimal"
                  placeholder="R$ 0,00"
                  value={costDisplay || ""}
                  onChange={(e) => {
                    const raw = parseBRL(e.target.value);
                    setCostDisplay(raw > 0 ? formatBRL(raw) : "");
                    setCostRaw(raw / 100);
                    clearError();
                  }}
                  onFocus={(e) => e.target.select()}
                  className="calc-input"
                  aria-describedby="cost-help"
                />
                <span className={`valid-check ${costRaw > 0 ? "show" : ""}`}>
                  <Check strokeWidth={3} />
                </span>
              </div>
              <span id="cost-help" className="sr-only">
                Valor em reais por hora
              </span>
            </div>

            {/* ── Summary preview ── */}
            {filledCount === 3 && !result && (
              <div className="calc-summary animate-result-reveal">
                <p className="calc-summary-text">
                  <strong>Resumo:</strong> {hoursPerDay}h/dia × {daysPerWeek} dias/semana × {costDisplay}/hora
                </p>
              </div>
            )}

            {/* Calculate button with tactile feedback */}
            <button
              onClick={handleCalcClick}
              className={`btn btn-primary w-full mt-2 ${
                btnState === "pressing" ? "btn-pressing" : ""
              } ${btnState === "rebounding" ? "btn-rebounding" : ""}`}
            >
              <span className="btn-label">Calcular Economia</span>
              <ArrowRight className="w-4 h-4 opacity-70 ml-2" />
            </button>

            {/* Error message — specific fields */}
            {error && hasInteracted && (
              <div className="calc-error animate-result-reveal">
                <AlertCircle strokeWidth={2.5} />
                <span>
                  Informe{" "}
                  <strong>{errorFields.join(", ")}</strong> para ver o resultado.
                </span>
              </div>
            )}
          </div>

          {/* Skeleton loading */}
          {showSkeleton && (
            <div className="skeleton-card mt-8">
              <div className="skeleton-bar" style={{ width: "40%" }} />
              <div className="flex gap-4">
                <div className="skeleton-bar" style={{ width: "48%", height: "60px" }} />
                <div className="skeleton-bar" style={{ width: "48%", height: "60px" }} />
              </div>
              <div className="skeleton-bar" style={{ width: "80%" }} />
              <div className="skeleton-bar" style={{ width: "100%", height: "48px" }} />
            </div>
          )}

          {/* Result Card */}
          {result && (
            <div
              className="result-card mt-8 p-6 sm:p-8 animate-result-reveal"
              role="status"
              aria-live="polite"
            >
              <div className="flex items-center gap-2.5 mb-5">
                <CheckCircle
                  className="w-5 h-5 text-fc-whatsapp flex-shrink-0"
                  strokeWidth={2.5}
                />
                <span className="font-bold text-fc-black text-lg tracking-[-0.02em]">
                  Seu Resultado
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="result-metric">
                  <p className="result-metric-label">
                    Horas economizadas/mês
                  </p>
                  <p className="result-metric-value text-fc-black">
                    <CountUp value={result.hours.toFixed(1)} suffix="h" />
                  </p>
                </div>
                <div className="result-metric">
                  <p className="result-metric-label">
                    Economia mensal (R$)
                  </p>
                  <p className="result-metric-value text-fc-red">
                    <CountUp value={result.money.toFixed(2)} prefix="R$ " decimals={2} />
                  </p>
                </div>
              </div>

              {/* Annual projection */}
              <div className="result-annual">
                <div className="result-annual-inner">
                  <p className="result-annual-label">
                    Projeção anual (12 meses)
                  </p>
                  <p className="result-annual-value">
                    <CountUp
                      value={(result.money * 12).toFixed(2)}
                      prefix="R$ "
                      decimals={2}
                    />
                    <span className="result-annual-hours">
                      / {Math.round(result.hours * 12)}h
                    </span>
                  </p>
                </div>
              </div>

              <div className="result-impact">
                Com uma automação da Freitas.corp, você economizaria{" "}
                <strong>{result.hours.toFixed(1)} horas</strong> e{" "}
                <strong>
                  R$ {result.money.toFixed(2).replace(".", ",")}
                </strong>{" "}
                por mês — isso são{" "}
                <strong>
                  R$ {(result.money * 12).toFixed(2).replace(".", ",")} por ano
                </strong>.
              </div>

              <a
                href={`${WHATSAPP_BASE_URL}${dynamicWhatsAppMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
                onClick={
                  createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>
                }
              >
                Quero Automatizar Agora
                <ArrowRight className="w-4 h-4 opacity-60" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Micro toast */}
      {toastMessage && (
        <div
          className={`micro-toast ${toastMessage ? "visible" : ""}`}
          role="status"
          aria-live="polite"
        >
          {toastMessage}
        </div>
      )}
    </section>
  );
}

/* ============================================
   HOW IT WORKS
   Shimmer line, step icons, circular reveal.
   ============================================ */

function HowItWorksSection() {
  return (
    <section className="py-[var(--section-py)] px-6 bg-fc-white">
      <div className="max-w-6xl mx-auto">
        <div className="reveal-section text-center mb-20">
          <h2 className="section-heading">Simples, Rápido e Eficiente</h2>
          <div className="section-accent-line" />
        </div>

        <div className="reveal-section relative stagger">
          <div
            className="hidden md:block shimmer-line-flow"
            style={{
              position: "absolute",
              top: "2.375rem",
              left: "18%",
              right: "18%",
            }}
          />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6">
            {STEPS.map((step, idx) => {
              const StepIcon = STEP_ICONS[idx];
              return (
                <div
                  key={idx}
                  className="reveal-section step-item group"
                  style={{ "--reveal-delay": `${idx * 120}ms` } as React.CSSProperties}
                >
                  <span
                    className="step-watermark reveal-circle"
                    style={{ "--reveal-delay": `${idx * 120}ms` } as React.CSSProperties}
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <div className="step-circle mb-6 mx-auto">{idx + 1}</div>
                  <div className="step-icon-wrapper">
                    <StepIcon className="w-4 h-4" strokeWidth={1.5} />
                  </div>
                  <p className="step-text">{step}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   GUARANTEE SECTION
   ============================================ */

function GuaranteeSection() {
  return (
    <section id="garantia" className="guarantee-section py-[var(--section-py)] px-6">
      <div className="relative z-10 max-w-3xl mx-auto text-center reveal-section">
        <div className="guarantee-icon-ring mb-8 animate-gentle-float mx-auto">
          <Shield className="w-9 h-9 text-fc-white" strokeWidth={1.5} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-fc-white mb-6 tracking-[-0.025em]">
          Garantia de Satisfação
        </h2>
        <p className="text-fc-white/85 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Todas as soluções entregues pela Freitas.corp possuem garantia de
          funcionamento e suporte técnico dedicado. Se algo não sair como
          combinado, nós resolvemos.
        </p>
        <a
          href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-white"
          onClick={
            createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>
          }
        >
          Solicitar Orçamento
          <ArrowRight className="w-4 h-4 opacity-50" />
        </a>
      </div>
    </section>
  );
}

/* ============================================
   FAQ SECTION
   ============================================ */

function FAQItem({ item, index }: { item: (typeof FAQ_ITEMS)[0]; index: number }) {
  const [open, setOpen] = useState(index === 0);

  return (
    <div
      className={`faq-item ${open ? "faq-open" : ""}`}
      style={{ animationDelay: `${index * 60}ms` }}
    >
      <button
        className="faq-question"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
      >
        <span className="faq-q-num">{String(index + 1).padStart(2, "0")}</span>
        <span className="faq-q-text">{item.q}</span>
        <ChevronDown
          className={`faq-chevron ${open ? "faq-chevron-open" : ""}`}
          size={18}
        />
      </button>
      {open && (
        <div className="faq-answer" key={item.q}>
          <p className="faq-answer-text">{item.a}</p>
        </div>
      )}
    </div>
  );
}

function FAQSection() {
  return (
    <section className="py-[var(--section-py)] px-6 bg-fc-gray">
      <div className="max-w-2xl mx-auto">
        <div className="text-center mb-10">
          <span className="section-icon-wrap">
            <HelpCircle className="section-icon" strokeWidth={1.5} />
          </span>
          <h2 className="section-heading">Perguntas Frequentes</h2>
          <div className="section-accent-line" />
          <p className="text-fc-gray-text text-lg mt-5">
            Tire suas dúvidas sobre nossos serviços.
          </p>
        </div>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, idx) => (
            <FAQItem key={idx} item={item} index={idx} />
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   ABOUT SECTION
   Rotating border avatar.
   ============================================ */

function AboutSection() {
  return (
    <section id="contato" className="py-[var(--section-py)] px-6 bg-fc-white">
      <div className="max-w-2xl mx-auto text-center reveal-section">
        <div className="avatar-ring-anim">
          <div className="about-avatar">
            <span className="about-avatar-initials">RF</span>
          </div>
        </div>

        <h3 className="text-2xl font-bold text-fc-black mb-1 tracking-[-0.02em]">
          Raphael Freitas dos Santos
        </h3>
        <p className="text-fc-red font-semibold mb-6 text-xs tracking-widest uppercase">
          Fundador &amp; Desenvolvedor
        </p>
        <p className="text-fc-gray-text text-lg leading-relaxed mb-8 max-w-lg mx-auto">
          Sou desenvolvedor de software especializado em Python e tecnologias
          web. Crio desde sites e sistemas web automatizados até automações
          inteligentes que eliminam tarefas repetitivas. Meu objetivo é ajudar
          pequenas empresas a usarem tecnologia de forma simples e eficaz
          para resolver problemas reais do dia a dia.
        </p>

        {/* Contact Info */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
          <a
            href={`tel:+${WHATSAPP_NUMBER}`}
            className="about-contact-item"
          >
            <Phone className="w-4 h-4 text-fc-red" strokeWidth={2} />
            <span>{PHONE_DISPLAY}</span>
          </a>
          <a
            href={`mailto:${EMAIL_DISPLAY}`}
            className="about-contact-item"
          >
            <Mail className="w-4 h-4 text-fc-red" strokeWidth={2} />
            <span>{EMAIL_DISPLAY}</span>
          </a>
        </div>

        <div className="flex items-center justify-center gap-3">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-[1.125rem] h-[1.125rem]" strokeWidth={1.5} />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn"
            aria-label="GitHub"
          >
            <Github className="w-[1.125rem] h-[1.125rem]" strokeWidth={1.5} />
          </a>
          <a
            href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="social-btn social-btn-whatsapp"
            aria-label="WhatsApp"
          >
            <MessageCircle className="w-[1.125rem] h-[1.125rem]" strokeWidth={1.5} />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FOOTER
   Gradient line at top.
   ============================================ */

function Footer() {
  return (
    <footer className="bg-[#080808] py-8 px-6 mt-auto">
      <div className="footer-gradient-line" aria-hidden="true" />
      <div className="max-w-6xl mx-auto">
        {/* Top row: brand + contact */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6">
          <a
            href="#inicio"
            onClick={(e) => { e.preventDefault(); scrollTo("#inicio"); }}
            className="text-white text-lg font-bold tracking-tight"
          >
            Freitas<span className="text-fc-red">.corp</span>
          </a>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <a
              href={`tel:+${WHATSAPP_NUMBER}`}
              className="footer-link"
            >
              <Phone className="w-3.5 h-3.5" strokeWidth={2} />
              {PHONE_DISPLAY}
            </a>
            <a
              href={`mailto:${EMAIL_DISPLAY}`}
              className="footer-link"
            >
              <Mail className="w-3.5 h-3.5" strokeWidth={2} />
              {EMAIL_DISPLAY}
            </a>
          </div>
        </div>
        {/* Divider */}
        <div className="h-px bg-white/5 mb-6" />
        {/* Bottom row: copyright + socials */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#444] text-sm tracking-wide">
            © {new Date().getFullYear()} Freitas.corp — Todos os direitos reservados.
          </p>
          <div className="flex items-center gap-2">
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-[1.125rem] h-[1.125rem]" strokeWidth={1.5} />
            </a>
            <a
              href={GITHUB_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="GitHub"
            >
              <Github className="w-[1.125rem] h-[1.125rem]" strokeWidth={1.5} />
            </a>
            <a
              href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-social-link"
              aria-label="WhatsApp"
            >
              <MessageCircle className="w-[1.125rem] h-[1.125rem]" strokeWidth={1.5} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

/* ============================================
   WHATSAPP FAB
   ============================================ */

function WhatsAppButton() {
  return (
    <a
      href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab animate-fab-pulse"
      aria-label="Contato via WhatsApp"
    >
      <MessageCircle className="w-7 h-7 text-fc-white" strokeWidth={2} />
    </a>
  );
}

/* ============================================
   MAIN PAGE
   ============================================ */

export default function HomePage() {
  const wrapperRef = useSectionReveal();

  return (
    <div ref={wrapperRef} className="min-h-screen flex flex-col">
      <PageProgress />
      <Header />
      <ParallaxElements />
      <main className="flex-1">
        <HeroSection />
        <WebDevSection />
        <TrustBarSection />
        <ServicesSection />
        <ProjectShowcaseSection />
        <CalculatorSection />
        <HowItWorksSection />
        <GuaranteeSection />
        <FAQSection />
        <AboutSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
