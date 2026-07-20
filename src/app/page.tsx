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
   Observes .reveal-section elements and
   adds .section-visible when in viewport.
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
            entry.target.classList.remove("section-hidden");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -40px 0px" }
    );

    const sections = el.querySelectorAll(".reveal-section");
    sections.forEach((s) => observer.observe(s));

    return () => observer.disconnect();
  }, []);

  return ref;
}

/* ============================================
   HEADER COMPONENT
   Fixed nav with glass effect on scroll,
   active section tracking, mobile overlay.
   ============================================ */

function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("inicio");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sectionIds = NAV_LINKS.map((l) => l.href.replace("#", ""));
      for (let i = sectionIds.length - 1; i >= 0; i--) {
        const el = document.getElementById(sectionIds[i]);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 120) {
            setActiveSection(sectionIds[i]);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  /* Lock body scroll when mobile menu is open */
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
      {/* === HEADER BAR === */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled ? "header-glass" : "bg-fc-black"
        }`}
      >
        <div className="mx-auto max-w-7xl flex items-center justify-between px-6 lg:px-8 h-16">
          {/* Logo */}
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

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.replace("#", "");
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollTo(link.href);
                  }}
                  className={`nav-desktop-link ${isActive ? "active" : ""}`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Mobile Hamburger */}
          <button
            className="md:hidden text-fc-white p-2 -mr-2 relative z-10"
            onClick={() => setMobileOpen(true)}
            aria-label="Abrir menu"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* === MOBILE OVERLAY === */}
      <div
        className="mobile-overlay"
        data-open={mobileOpen ? "true" : "false"}
      >
        <button
          className="absolute top-4 right-6 text-fc-white p-2"
          onClick={() => setMobileOpen(false)}
          aria-label="Fechar menu"
        >
          <X className="w-7 h-7" />
        </button>
        <nav className="flex flex-col items-center gap-8">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href.replace("#", "");
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => {
                  e.preventDefault();
                  scrollTo(link.href);
                }}
                className={`nav-link ${isActive ? "active" : ""}`}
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
   Cinematic intro with radial glow
   and subtle grid texture.
   ============================================ */

function HeroSection() {
  const scrollTo = useCallback((href: string) => {
    const el = document.getElementById(href.replace("#", ""));
    if (el) el.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <section id="inicio" className="hero-section">
      <div className="relative z-10 max-w-3xl animate-fade-in-up">
        {/* Tagline chip */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-white/10 mb-8 animate-fade-in" style={{ animationDelay: "0.2s", opacity: 0 }}>
          <span className="w-1.5 h-1.5 rounded-full bg-fc-red animate-pulse" />
          <span className="text-fc-gray-light text-sm font-medium">
            Software sob medida para seu negócio
          </span>
        </div>

        <h1 className="text-4xl sm:text-5xl md:text-[3.5rem] lg:text-6xl font-bold text-fc-white leading-[1.1] tracking-tight mb-6">
          Transformamos Problemas em{" "}
          <span className="text-fc-red relative inline-block">
            Soluções Inteligentes
            <span className="absolute -bottom-1 left-0 right-0 h-[3px] bg-fc-red/30 rounded-full" />
          </span>
        </h1>
        <p className="text-lg sm:text-xl text-fc-gray-text mb-10 max-w-2xl mx-auto leading-relaxed">
          Sites, sistemas web e automações em Python para pequenas e micro
          empresas que querem crescer com tecnologia.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary"
          >
            <Phone className="w-5 h-5" />
            Falar com Especialista
            <ArrowRight className="w-4 h-4 opacity-60" />
          </a>
          <button
            onClick={() => scrollTo("#servicos")}
            className="btn-outline"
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
   3 premium cards with gradient border glow
   and staggered reveal animation.
   ============================================ */

function ServicesSection() {
  return (
    <section id="servicos" className="py-24 md:py-32 px-6 bg-fc-white">
      <div className="max-w-6xl mx-auto">
        <div className="reveal-section text-center mb-16">
          <h2 className="section-title mb-3">
            O Que Podemos Fazer Pelo Seu Negócio
          </h2>
          <div className="w-12 h-1 bg-fc-red rounded-full mx-auto" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 stagger-children">
          {SERVICES.map((service, idx) => (
            <div key={idx} className="reveal-section service-card group">
              <service.icon
                className="card-icon w-12 h-12 text-fc-red mb-6"
                strokeWidth={1.5}
              />
              <h3 className="text-xl font-bold text-fc-black mb-4 tracking-tight">
                {service.title}
              </h3>
              <p className="text-fc-gray-text leading-relaxed text-[0.9375rem]">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   CALCULATOR SECTION
   Interactive ROI calculator with
   animated result card and dynamic CTA.
   ============================================ */

function CalculatorSection() {
  const [hoursPerDay, setHoursPerDay] = useState("");
  const [daysPerWeek, setDaysPerWeek] = useState("");
  const [costPerHour, setCostPerHour] = useState("");
  const [result, setResult] = useState<{
    hours: number;
    money: number;
  } | null>(null);
  const [error, setError] = useState("");

  const calculate = useCallback(() => {
    const h = parseFloat(hoursPerDay);
    const d = parseFloat(daysPerWeek);
    const c = parseFloat(costPerHour);

    if (!h || !d || !c || h <= 0 || d <= 0 || c <= 0) {
      setError("Preencha todos os campos para calcular.");
      setResult(null);
      return;
    }

    setError("");
    const hoursMonth = h * d * 4.33;
    const moneyMonth = hoursMonth * c;
    setResult({ hours: hoursMonth, money: moneyMonth });
  }, [hoursPerDay, daysPerWeek, costPerHour]);

  const dynamicWhatsAppMsg = encodeURIComponent(
    `Olá Raphael! Com uma automação eu economizaria R$ ${result?.money.toFixed(2).replace(".", ",")} por mês. Gostaria de saber mais.`
  );

  return (
    <section id="calculadora" className="py-24 md:py-32 px-6 bg-fc-gray">
      <div className="max-w-2xl mx-auto">
        <div className="reveal-section text-center mb-12">
          <h2 className="section-title mb-3">
            Descubra Quanto Tempo e Dinheiro Você Perde
          </h2>
          <p className="text-fc-gray-text text-lg mt-4">
            Preencha os campos e veja o impacto de uma automação profissional.
          </p>
        </div>

        <div className="reveal-section bg-fc-white rounded-2xl p-8 sm:p-10" style={{ boxShadow: "var(--shadow-lg)" }}>
          <div className="space-y-5">
            {/* Hours per day */}
            <div>
              <label
                htmlFor="hours-per-day"
                className="block text-sm font-medium text-fc-black mb-2 tracking-tight"
              >
                Horas gastas por dia com tarefas manuais
              </label>
              <input
                id="hours-per-day"
                type="number"
                step="0.5"
                min="0"
                placeholder="Ex: 3"
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(e.target.value)}
                className="calc-input"
              />
            </div>

            {/* Days per week */}
            <div>
              <label
                htmlFor="days-per-week"
                className="block text-sm font-medium text-fc-black mb-2 tracking-tight"
              >
                Dias por semana que realiza essas tarefas
              </label>
              <input
                id="days-per-week"
                type="number"
                min="1"
                max="7"
                step="1"
                placeholder="Ex: 5"
                value={daysPerWeek}
                onChange={(e) => setDaysPerWeek(e.target.value)}
                className="calc-input"
              />
            </div>

            {/* Cost per hour */}
            <div>
              <label
                htmlFor="cost-per-hour"
                className="block text-sm font-medium text-fc-black mb-2 tracking-tight"
              >
                Custo da hora de trabalho (R$)
              </label>
              <input
                id="cost-per-hour"
                type="number"
                step="0.01"
                min="0"
                placeholder="Ex: 50.00"
                value={costPerHour}
                onChange={(e) => setCostPerHour(e.target.value)}
                className="calc-input"
              />
            </div>

            {/* Calculate Button */}
            <button onClick={calculate} className="btn-primary w-full mt-2">
              Calcular
            </button>

            {/* Error */}
            {error && (
              <p className="text-fc-red text-sm text-center font-medium animate-fade-in">
                {error}
              </p>
            )}
          </div>

          {/* Result Card */}
          {result && (
            <div className="result-card mt-8 p-6 sm:p-8 animate-result-fade-in">
              <div className="flex items-center gap-2.5 mb-5">
                <CheckCircle
                  className="w-6 h-6 text-fc-whatsapp flex-shrink-0"
                  strokeWidth={2}
                />
                <span className="font-bold text-fc-black text-lg tracking-tight">
                  Resultado
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="result-metric">
                  <p className="text-sm text-fc-gray-text mb-1">
                    Horas economizadas/mês
                  </p>
                  <p className="text-2xl font-bold text-fc-black tracking-tight">
                    {result.hours.toFixed(1)}h
                  </p>
                </div>
                <div className="result-metric">
                  <p className="text-sm text-fc-gray-text mb-1">
                    Dinheiro economizado/mês
                  </p>
                  <p className="text-2xl font-bold text-fc-red tracking-tight">
                    R$ {result.money.toFixed(2).replace(".", ",")}
                  </p>
                </div>
              </div>

              <p className="text-fc-black font-semibold text-center leading-relaxed mb-6 text-[0.9375rem]">
                Com uma automação da Freitas.corp, você economizaria{" "}
                <span className="text-fc-red">
                  {result.hours.toFixed(1)} horas
                </span>{" "}
                e{" "}
                <span className="text-fc-red">
                  R$ {result.money.toFixed(2).replace(".", ",")}
                </span>{" "}
                por mês.
              </p>

              <a
                href={`${WHATSAPP_BASE_URL}${dynamicWhatsAppMsg}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full"
              >
                Quero Automatizar Agora
                <ArrowRight className="w-4 h-4 opacity-70" />
              </a>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

/* ============================================
   HOW IT WORKS SECTION
   4-step process with connecting line,
   animated circles, and staggered reveal.
   ============================================ */

function HowItWorksSection() {
  return (
    <section className="py-24 md:py-32 px-6 bg-fc-white">
      <div className="max-w-6xl mx-auto">
        <div className="reveal-section text-center mb-20">
          <h2 className="section-title mb-3">Simples, Rápido e Eficiente</h2>
          <div className="w-12 h-1 bg-fc-red rounded-full mx-auto" />
        </div>

        <div className="reveal-section relative stagger-children">
          {/* Connecting line — desktop */}
          <div className="hidden md:block absolute top-[2.625rem] left-[18%] right-[18%] step-connector animate-line-grow" />

          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-6">
            {STEPS.map((step, idx) => (
              <div key={idx} className="reveal-section step-item relative text-center group">
                <span className="step-number-bg">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <div className="step-circle mb-6 mx-auto">
                  {idx + 1}
                </div>
                <p className="relative z-10 text-fc-black font-medium text-[0.9375rem] leading-relaxed max-w-[200px] mx-auto tracking-tight">
                  {step}
                </p>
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
   Full-width red with radial glow
   and white CTA button.
   ============================================ */

function GuaranteeSection() {
  return (
    <section id="garantia" className="guarantee-section py-24 md:py-32 px-6">
      <div className="relative z-10 max-w-3xl mx-auto text-center reveal-section">
        <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-white/10 mb-8 animate-float">
          <Shield className="w-10 h-10 text-fc-white" strokeWidth={1.5} />
        </div>
        <h2 className="text-3xl sm:text-4xl font-bold text-fc-white mb-6 tracking-tight">
          Garantia de Satisfação
        </h2>
        <p className="text-fc-white/90 text-lg leading-relaxed mb-10 max-w-2xl mx-auto">
          Todas as soluções entregues pela Freitas.corp possuem garantia de
          funcionamento e suporte técnico dedicado. Se algo não sair como
          combinado, nós resolvemos.
        </p>
        <a
          href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-white"
        >
          Solicitar Orçamento
          <ArrowRight className="w-4 h-4 opacity-60" />
        </a>
      </div>
    </section>
  );
}

/* ============================================
   ABOUT SECTION
   Founder profile with avatar ring,
   social icons, and clean layout.
   ============================================ */

function AboutSection() {
  return (
    <section id="contato" className="py-24 md:py-32 px-6 bg-fc-white">
      <div className="max-w-2xl mx-auto text-center reveal-section">
        {/* Avatar */}
        <div className="about-avatar">
          <span className="text-fc-white text-3xl font-bold tracking-tight">
            RF
          </span>
        </div>

        <h3 className="text-2xl font-bold text-fc-black mb-1 tracking-tight">
          Raphael Freitas dos Santos
        </h3>
        <p className="text-fc-red font-medium mb-6 text-[0.9375rem]">
          Fundador &amp; Desenvolvedor
        </p>
        <p className="text-fc-gray-text text-lg leading-relaxed mb-8 max-w-lg mx-auto">
          Sou desenvolvedor de software especializado em Python e tecnologias
          web. Meu objetivo é ajudar pequenas empresas a usarem tecnologia de
          forma simples e eficaz para resolver problemas reais do dia a dia.
        </p>

        {/* Social Icons */}
        <div className="flex items-center justify-center gap-3">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="social-icon"
            aria-label="GitHub"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </div>
    </section>
  );
}

/* ============================================
   FOOTER
   Sticky bottom, compact, social links.
   ============================================ */

function Footer() {
  return (
    <footer className="bg-fc-black py-6 px-6 mt-auto">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <p className="text-fc-gray-text text-sm">
          © 2026 Freitas.corp — Todos os direitos reservados.
        </p>
        <div className="flex items-center gap-3">
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-[1.125rem] h-[1.125rem]" />
          </a>
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="footer-link"
            aria-label="GitHub"
          >
            <Github className="w-[1.125rem] h-[1.125rem]" />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* ============================================
   WHATSAPP FLOATING BUTTON
   Premium FAB with pulse animation
   and spring hover effect.
   ============================================ */

function WhatsAppButton() {
  return (
    <a
      href={`${WHATSAPP_BASE_URL}${WHATSAPP_DEFAULT_MSG}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-fab animate-whatsapp-pulse"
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