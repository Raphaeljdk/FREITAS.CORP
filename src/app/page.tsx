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
} from "lucide-react";

/* ============================================
   CONSTANTS
   ============================================ */

const WHATSAPP_NUMBER = "5511947374151";
const WHATSAPP_DEFAULT_MSG = encodeURIComponent(
  "Olá Raphael, preciso de uma solução de software"
);
const WHATSAPP_BASE_URL = `https://wa.me/${WHATSAPP_NUMBER}?text=`;
const LINKEDIN_URL = "https://www.linkedin.com/in/raphael-freitas-dos-santos";
const GITHUB_URL = "https://github.com/raphaelfreitas";

const NAV_LINKS = [
  { label: "Início", href: "#inicio" },
  { label: "Serviços", href: "#servicos" },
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
      "Sistemas personalizados para controle financeiro, estoque, agendamento online e gestão completa do seu negócio.",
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

/* ============================================
   INTERSECTION OBSERVER HOOK
   ============================================ */

function useSectionReveal() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("section-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.06, rootMargin: "0px 0px -30px 0px" }
    );

    el.querySelectorAll(".reveal-section").forEach((s) => observer.observe(s));
    return () => observer.disconnect();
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
   Subtle perspective tilt on service cards.
   ============================================ */

function useCardTilt() {
  const handleMouseMove = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    const rotateX = ((y - centerY) / centerY) * -4;
    const rotateY = ((x - centerX) / centerX) * 4;

    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-6px)`;
  }, []);

  const handleMouseLeave = useCallback((e: React.MouseEvent<HTMLDivElement>) => {
    e.currentTarget.style.transform = "";
  }, []);

  return { handleMouseMove, handleMouseLeave };
}

/* ============================================
   PAGE SCROLL PROGRESS
   Thin red bar at top of viewport.
   ============================================ */

function PageProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let ticking = false;
    const update = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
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
   HEADER
   ============================================ */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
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
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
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
            onClick={(e) => { e.preventDefault(); scrollTo("#inicio"); }}
            className="text-fc-white text-xl font-bold tracking-tight relative z-10"
          >
            Freitas<span className="text-fc-red">.corp</span>
          </a>

          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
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

      <div className="mobile-overlay" data-open={mobileOpen ? "true" : "false"}>
        <button
          className="absolute top-4 right-6 text-fc-white/50 hover:text-fc-white p-2 transition-colors duration-200"
          onClick={() => setMobileOpen(false)}
          aria-label="Fechar menu"
        >
          <X className="w-7 h-7" strokeWidth={1.5} />
        </button>
        <nav className="flex flex-col items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => { e.preventDefault(); scrollTo(link.href); }}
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
   ============================================ */

function HeroSection() {
  const scrollTo = useCallback((href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section id="inicio" className="hero-section">
      <div className="relative z-10 max-w-3xl">
        <div className="hero-chip mb-8 animate-fade-in" style={{ animationDelay: "0.15s" }}>
          <span className="chip-dot" />
          <span className="text-fc-gray-light text-sm font-medium">
            Software sob medida para seu negócio
          </span>
        </div>

        <h1
          className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-6xl font-bold text-fc-white leading-[1.06] tracking-[-0.04em] mb-6 animate-reveal-up"
          style={{ animationDelay: "0.25s" }}
        >
          Transformamos Problemas em{" "}
          <span className="hero-accent text-fc-red">Soluções Inteligentes</span>
        </h1>

        <p
          className="text-lg sm:text-xl text-fc-gray-text mb-10 max-w-2xl mx-auto leading-relaxed animate-fade-in"
          style={{ animationDelay: "0.55s" }}
        >
          Sites, sistemas web e automações em Python para pequenas e micro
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
            onClick={createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>}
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
      {/* Shimmer layer */}
      <div className="card-shimmer" />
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
   CALCULATOR SECTION
   Enhanced form with labeled fields,
   icons, validation states, and animated
   result card with counter-style values.
   ============================================ */

function CalculatorSection() {
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [costPerHour, setCostPerHour] = useState("");
  const [result, setResult] = useState<{
    hours: number;
    money: number;
  } | null>(null);
  const [error, setError] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  const calculate = useCallback(() => {
    const h = parseFloat(hoursPerDay);
    const d = parseFloat(daysPerWeek);
    const c = parseFloat(costPerHour);

    setHasInteracted(true);

    if (!h || !d || !c || h <= 0 || d <= 0 || c <= 0) {
      setError(true);
      setResult(null);
      return;
    }

    setError(false);
    const hoursMonth = h * d * 4.33;
    const moneyMonth = hoursMonth * c;
    setResult({ hours: hoursMonth, money: moneyMonth });
  }, [hoursPerDay, daysPerWeek, costPerHour]);

  // Clear error when user starts typing
  const clearError = useCallback(() => {
    if (error) setError(false);
  }, [error]);

  const dynamicWhatsAppMsg = encodeURIComponent(
    `Olá Raphael! Com uma automação eu economizaria R$ ${result?.money.toFixed(2).replace(".", ",")} por mês. Gostaria de saber mais.`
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
            Preencha os campos e veja o impacto de uma automação profissional.
          </p>
        </div>

        <div className="reveal-section calc-card">
          <div>
            {/* Hours per day */}
            <div className={`calc-field ${error && hasInteracted ? "has-error" : ""}`}>
              <label htmlFor="hours-per-day" className="calc-label">
                <Clock className="label-icon" strokeWidth={2} />
                Horas gastas por dia com tarefas manuais
              </label>
              <div className="calc-input-wrapper">
                <input
                  id="hours-per-day"
                  type="number"
                  step="0.5"
                  min="0"
                  placeholder="Ex: 3"
                  value={hoursPerDay}
                  onChange={(e) => { clearError(); setHoursPerDay(e.target.value); }}
                  className="calc-input"
                  aria-describedby="hours-help"
                />
              </div>
              <span id="hours-help" className="sr-only">Meia hora, 0.5</span>
            </div>

            {/* Days per week */}
            <div className={`calc-field ${error && hasInteracted ? "has-error" : ""}`}>
              <label htmlFor="days-per-week" className="calc-label">
                <CalendarDays className="label-icon" strokeWidth={2} />
                Dias por semana que realiza essas tarefas
              </label>
              <div className="calc-input-wrapper">
                <input
                  id="days-per-week"
                  type="number"
                  min="1"
                  max="7"
                  step="1"
                  placeholder="Ex: 5"
                  value={daysPerWeek}
                  onChange={(e) => { clearError(); setDaysPerWeek(e.target.value); }}
                  className="calc-input"
                />
              </div>
            </div>

            {/* Cost per hour */}
            <div className={`calc-field ${error && hasInteracted ? "has-error" : ""}`}>
              <label htmlFor="cost-per-hour" className="calc-label">
                <DollarSign className="label-icon" strokeWidth={2} />
                Custo da hora de trabalho (R$)
              </label>
              <div className="calc-input-wrapper">
                <input
                  id="cost-per-hour"
                  type="number"
                  step="0.01"
                  min="0"
                  placeholder="Ex: 50.00"
                  value={costPerHour}
                  onChange={(e) => { clearError(); setCostPerHour(e.target.value); }}
                  className="calc-input"
                />
              </div>
            </div>

            {/* Calculate */}
            <button
              onClick={(e) => {
                createRipple(e as unknown as React.MouseEvent<HTMLElement>);
                calculate();
              }}
              className="btn btn-primary w-full mt-2"
            >
              Calcular
            </button>

            {/* Error message */}
            {error && hasInteracted && (
              <div className="calc-error animate-result-reveal">
                <AlertCircle strokeWidth={2.5} />
                Preencha todos os campos para calcular.
              </div>
            )}
          </div>

          {/* Result Card */}
          {result && (
            <div className="result-card mt-8 p-6 sm:p-8 animate-result-reveal">
              <div className="flex items-center gap-2.5 mb-5">
                <CheckCircle
                  className="w-5 h-5 text-fc-whatsapp flex-shrink-0"
                  strokeWidth={2.5}
                />
                <span className="font-bold text-fc-black text-lg tracking-[-0.02em]">
                  Resultado
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="result-metric">
                  <p className="result-metric-label">
                    Horas economizadas/mês
                  </p>
                  <p className="result-metric-value text-fc-black">
                    {result.hours.toFixed(1)}h
                  </p>
                </div>
                <div className="result-metric">
                  <p className="result-metric-label">
                    Dinheiro economizado/mês
                  </p>
                  <p className="result-metric-value text-fc-red">
                    R$ {result.money.toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </div>

              <div className="result-impact">
                Com uma automação da Freitas.corp, você economizaria{" "}
                <strong>{result.hours.toFixed(1)} horas</strong> e{" "}
                <strong>
                  R$ {result.money.toFixed(2).replace(".", ",")}
                </strong>{" "}
                por mês.
              </div>

              <a
                href={`${WHATSAPP_BASE_URL}${dynamicWhatsAppMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp w-full"
                onClick={createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>}
              >
                Quero Automatizar Agora
                <ArrowRight className="w-4 h-4 opacity-60" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   HOW IT WORKS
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
          <div className="hidden md:block step-connector-line left-[18%] right-[18%]" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6">
            {STEPS.map((step, idx) => (
              <div
                key={idx}
                className="reveal-section step-item group"
                style={{ "--reveal-delay": `${idx * 120}ms` } as React.CSSProperties}
              >
                <span className="step-watermark">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="step-circle mb-6 mx-auto">{idx + 1}</div>
                <p className="step-text">{step}</p>
              </div>
            ))}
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
          onClick={createRipple as unknown as React.MouseEventHandler<HTMLAnchorElement>}
        >
          Solicitar Orçamento
          <ArrowRight className="w-4 h-4 opacity-50" />
        </a>
      </div>
    </section>
  );
}

/* ============================================
   ABOUT SECTION
   ============================================ */

function AboutSection() {
  return (
    <section id="contato" className="py-[var(--section-py)] px-6 bg-fc-white">
      <div className="max-w-2xl mx-auto text-center reveal-section">
        <div className="about-avatar">
          <span className="about-avatar-initials">RF</span>
        </div>

        <h3 className="text-2xl font-bold text-fc-black mb-1 tracking-[-0.02em]">
          Raphael Freitas dos Santos
        </h3>
        <p className="text-fc-red font-semibold mb-6 text-xs tracking-widest uppercase">
          Fundador &amp; Desenvolvedor
        </p>
        <p className="text-fc-gray-text text-lg leading-relaxed mb-8 max-w-lg mx-auto">
          Sou desenvolvedor de software especializado em Python e tecnologias
          web. Meu objetivo é ajudar pequenas empresas a usarem tecnologia de
          forma simples e eficaz para resolver problemas reais do dia a dia.
        </p>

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
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FOOTER
   ============================================ */

function Footer() {
  return (
    <footer className="bg-[#080808] py-6 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-[#444] text-sm tracking-wide">
          © 2026 Freitas.corp — Todos os direitos reservados.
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
      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <CalculatorSection />
        <HowItWorksSection />
        <GuaranteeSection />
        <AboutSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </div>
  );
}