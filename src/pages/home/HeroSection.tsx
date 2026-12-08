import { useEffect, useState } from "react";
import { ArrowRight, Phone } from "lucide-react";
import { useQuoteModal } from "../../components/QuoteModal";
import banner1 from "../../assets/hero-images/foxess-banner-1.webp";
import banner1M640 from "../../assets/hero-images/foxess-banner-1-mobile-640.webp";
import banner1M828 from "../../assets/hero-images/foxess-banner-1-mobile-828.webp";
import banner1M1080 from "../../assets/hero-images/foxess-banner-1-mobile-1080.webp";
import banner1T1024 from "../../assets/hero-images/foxess-banner-1-tablet-1024.webp";
import banner1T1600 from "../../assets/hero-images/foxess-banner-1-tablet-1600.webp";

import banner2 from "../../assets/hero-images/foxess-banner-2.webp";
import banner2M640 from "../../assets/hero-images/foxess-banner-2-mobile-640.webp";
import banner2M828 from "../../assets/hero-images/foxess-banner-2-mobile-828.webp";
import banner2M1080 from "../../assets/hero-images/foxess-banner-2-mobile-1080.webp";
import banner2T1024 from "../../assets/hero-images/foxess-banner-2-tablet-1024.webp";
import banner2T1600 from "../../assets/hero-images/foxess-banner-2-tablet-1600.webp";

import banner3 from "../../assets/hero-images/foxess-banner-3.webp";
import banner3M640 from "../../assets/hero-images/foxess-banner-3-mobile-640.webp";
import banner3M828 from "../../assets/hero-images/foxess-banner-3-mobile-828.webp";
import banner3M1080 from "../../assets/hero-images/foxess-banner-3-mobile-1080.webp";
import banner3T1024 from "../../assets/hero-images/foxess-banner-3-tablet-1024.webp";
import banner3T1600 from "../../assets/hero-images/foxess-banner-3-tablet-1600.webp";

interface HeroSlide {
  id: string;
  image: string;
  mobileSrcSet: string;
  tabletSrcSet: string;
  alt: string;
  primaryCta: string;
  secondaryCta: string;
  secondaryTarget: string;
  modalSource: string;
}

const HERO_SLIDES: HeroSlide[] = [
  {
    id: "specialist-positioning",
    image: banner1,
    mobileSrcSet: `${banner1M640} 640w, ${banner1M828} 828w, ${banner1M1080} 1080w`,
    tabletSrcSet: `${banner1T1024} 1024w, ${banner1T1600} 1600w`,
    alt: "Sydney's No.1 FoxESS Installer — We Know FoxESS. Because That's All We Do. FoxESS battery and inverter on a modern Australian home.",
    primaryCta: "Get a FoxESS Quote",
    secondaryCta: "Explore Our Installations",
    secondaryTarget: "foxess-installations",
    modalSource: "Hero Banner 1 - Specialist Positioning",
  },
  {
    id: "expertise-experience",
    image: banner2,
    mobileSrcSet: `${banner2M640} 640w, ${banner2M828} 828w, ${banner2M1080} 1080w`,
    tabletSrcSet: `${banner2T1024} 1024w, ${banner2T1600} 1600w`,
    alt: "FoxESS Battery Experts. Built on Real Installation Experience — One Brand. One Speciality. A Better-Focused Installation.",
    primaryCta: "Get Your Free Quote",
    secondaryCta: "See Our Expertise",
    secondaryTarget: "why-solearth",
    modalSource: "Hero Banner 2 - Expertise & Experience",
  },
  {
    id: "customer-focused",
    image: banner3,
    mobileSrcSet: `${banner3M640} 640w, ${banner3M828} 828w, ${banner3M1080} 1080w`,
    tabletSrcSet: `${banner3T1024} 1024w, ${banner3T1600} 1600w`,
    alt: "Power Your Home with FoxESS. Installed by Specialists — Your Home. Your Energy. Our FoxESS Expertise.",
    primaryCta: "Get a FoxESS Quote",
    secondaryCta: "Discover FoxESS Solutions",
    secondaryTarget: "foxess-installations",
    modalSource: "Hero Banner 3 - Customer Focused",
  },
];

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  const lenis = (window as unknown as Record<string, unknown>).lenis as
    | {
        scrollTo: (
          target: HTMLElement,
          opts?: { offset?: number; duration?: number },
        ) => void;
      }
    | undefined;
  if (lenis?.scrollTo) {
    lenis.scrollTo(el, { offset: -72, duration: 1.0 });
  } else {
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

export default function HeroSection() {
  const [current, setCurrent] = useState(0);
  const { openQuoteModal } = useQuoteModal();

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const activeSlide = HERO_SLIDES[current];

  return (
    <section
      id="hero"
      onClick={() => openQuoteModal(activeSlide.modalSource)}
      className="relative text-white overflow-hidden cursor-pointer select-none"
      aria-label="SolEarth Energy FoxESS Specialist Hero Banners — Click anywhere to request a quote"
    >
      {/* Visually hidden H1 for SEO & screen readers — visual headlines are baked into the banners */}
      <h1 className="sr-only">
        Sydney&apos;s No.1 FoxESS Installer. We Know FoxESS. Because That&apos;s
        All We Do.
      </h1>

      {/* Responsive Banner Stage: 3:4 mobile, 4:3 tablet, 16:9 desktop */}
      <div className="relative w-full max-w-480 mx-auto aspect-[3/4] sm:aspect-[4/3] lg:aspect-video lg:max-h-[100svh] lg:min-h-105 bg-[#070E1A] overflow-hidden">
        {HERO_SLIDES.map((slide, index) => {
          const isActive = index === current;
          return (
            <div
              key={slide.id}
              className={`absolute inset-0 transition-opacity duration-700 ${
                isActive
                  ? "opacity-100 z-10"
                  : "opacity-0 z-0 pointer-events-none"
              }`}
            >
              <picture className="w-full h-full block">
                <source
                  media="(max-width: 639px)"
                  srcSet={slide.mobileSrcSet}
                  sizes="100vw"
                  width={1080}
                  height={1440}
                  type="image/webp"
                />
                <source
                  media="(min-width: 640px) and (max-width: 1023px)"
                  srcSet={slide.tabletSrcSet}
                  sizes="100vw"
                  width={1600}
                  height={1200}
                  type="image/webp"
                />
                <img
                  src={slide.image}
                  alt={slide.alt}
                  width={1920}
                  height={1080}
                  loading={index === 0 ? "eager" : "lazy"}
                  fetchPriority={index === 0 ? "high" : "low"}
                  decoding="async"
                  draggable={false}
                  className="w-full h-full object-cover object-center block"
                />
              </picture>
            </div>
          );
        })}

        {/* Desktop & Tablet CTA Buttons overlaid cleanly in the bottom-left safe area of the banner */}
        <div
          className="hidden sm:flex absolute bottom-6 md:bottom-10 left-6 md:left-14 lg:left-20 z-20 items-center gap-3 md:gap-4"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openQuoteModal(activeSlide.modalSource);
            }}
            className="inline-flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#e59c15] text-white font-bold px-6 md:px-7 py-3 md:py-3.5 rounded-full transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer text-xs md:text-sm"
          >
            {activeSlide.primaryCta}
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              scrollToSection(activeSlide.secondaryTarget);
            }}
            className="inline-flex items-center justify-center gap-2 bg-[#070E1A]/80 hover:bg-[#070E1A] border border-white/30 text-white font-bold px-6 md:px-7 py-3 md:py-3.5 rounded-full transition-all duration-200 backdrop-blur-xs cursor-pointer text-xs md:text-sm"
          >
            {activeSlide.secondaryCta}
          </button>
        </div>
      </div>

      {/* Mobile CTAs below 3:4 banner (visible at 375px without scrolling, >=44px tap height) */}
      <div
        className="flex sm:hidden flex-col gap-2 px-4 py-3 bg-[#070E1A] border-t border-white/10"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              openQuoteModal(activeSlide.modalSource);
            }}
            className="inline-flex items-center justify-center gap-1.5 min-h-[44px] flex-1 bg-[#f5a623] hover:bg-[#e59c15] text-[#070E1A] font-extrabold px-3.5 py-2.5 rounded-full transition-colors cursor-pointer text-xs whitespace-nowrap"
          >
            {activeSlide.primaryCta}
            <ArrowRight className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              scrollToSection(activeSlide.secondaryTarget);
            }}
            className="inline-flex items-center justify-center min-h-[44px] flex-1 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold px-3.5 py-2.5 rounded-full transition-colors cursor-pointer text-xs whitespace-nowrap"
          >
            {activeSlide.secondaryCta}
          </button>
        </div>

        <a
          href="tel:+61435359431"
          className="inline-flex items-center justify-center gap-2 min-h-[44px] w-full bg-white/5 hover:bg-white/10 border border-[#f5a623]/40 text-white font-bold px-4 py-2 rounded-full transition-colors text-xs"
        >
          <Phone className="w-3.5 h-3.5 text-[#f5a623] shrink-0" aria-hidden="true" />
          Call 0435 359 431
        </a>
      </div>

      {/* Visible Semantic Hero Description & Mobile CTAs (never overlaps banner artwork) */}
      {/* <div
        className="border-t border-white/10 bg-[#070E1A]/95"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-0 lg:px-0 py-4 sm:py-2 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-1 max-w-7xl">
            <p className="text-sm sm:text-base font-semibold text-white leading-snug">
              At Solearth Energy, FoxESS isn&apos;t just another battery brand we
              sell. It&apos;s the only battery brand we install.
            </p>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              We specialise in FoxESS battery installations across Sydney and
              NSW, bringing focused product knowledge and hands-on installation
              experience to every project.
            </p>
          </div>

          <div className="flex sm:hidden flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => openQuoteModal(activeSlide.modalSource)}
              className="inline-flex items-center justify-center gap-2 bg-[#f5a623] hover:bg-[#e59c15] text-white font-bold px-5 py-2.5 rounded-full transition-all duration-200 shadow-lg cursor-pointer text-xs"
            >
              {activeSlide.primaryCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollToSection(activeSlide.secondaryTarget)}
              className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/15 border border-white/25 text-white font-bold px-5 py-2.5 rounded-full transition-all duration-200 cursor-pointer text-xs"
            >
              {activeSlide.secondaryCta}
            </button>
          </div>
        </div>
      </div> */}
    </section>
  );
}
