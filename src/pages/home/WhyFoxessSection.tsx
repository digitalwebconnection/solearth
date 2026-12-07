import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Cpu,
  HeadphonesIcon,
  MessageSquare,
  ShieldCheck,
  Target,
  Wrench,
} from "lucide-react";
import { useQuoteModal } from "../../components/QuoteModal";
import installationImg from "../../assets/FoxESS/phase-03-installation.webp";
import workmanshipImg from "../../assets/FoxESS/showcase-complete.webp";
import commissioningImg from "../../assets/FoxESS/phase-04-commissioning.webp";

const SYSTEM_PILLARS = [
  "Battery Sizing",
  "Inverter Compatibility",
  "Existing Solar Systems",
  "Backup Requirements",
  "Electrical Configurations",
];

const cardReveal = {
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-60px" },
};

export default function WhyFoxessSection() {
  const { openQuoteModal } = useQuoteModal();
  const [activePillar, setActivePillar] = useState(0);

  return (
    <section
      id="why-solearth"
      aria-label="Why SolEarth — Our Differentiation"
      className="py-16 md:py-14 bg-[#f7f9fc] border-b border-slate-200/70 text-[#0a1f44]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-4">
        {/* Section Header */}
        <div className="max-w-6xl mx-auto text-center space-y-4 mb-12 md:mb-16">
          <div className="inline-flex items-center justify-center space-x-2.5">
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
            <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">
              WHY SOLEARTH? — OUR DIFFERENTIATION
            </span>
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
          </div>

          <h2 className="text-3xl md:text-5xl font-serif font-extrabold text-[#0a1f44] tracking-tight leading-tight">
            Plenty of Companies Install FoxESS. <br /> We Specialise in It.
          </h2>

          <div className="space-y-2.5 text-sm md:text-base text-slate-700 leading-relaxed max-w-6xl mx-auto pt-1">
            <p>
              There is a difference between offering a product and specialising
              in it. Many solar companies offer several battery brands. FoxESS
              may be one of many products in their catalogue.
            </p>
            <p className="font-semibold text-[#0a1f44]">
              We made a different decision. We chose to focus exclusively on
              FoxESS battery installations because we believe that
              specialisation matters.
            </p>
            <p>
              When you work with Solearth Energy, you&apos;re dealing with a
              team whose battery installation experience is concentrated on one
              ecosystem. From selecting the right battery configuration to
              understanding inverter compatibility, installation requirements,
              commissioning and system operation, our focus remains on FoxESS.
            </p>
          </div>
        </div>

        {/* 12-Column Asymmetric Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6">
          {/* 01 · 100% FoxESS Focus (Hero Navy Spotlight Bento Card) */}
          <motion.article
            {...cardReveal}
            transition={{ duration: 0.45, ease: "easeOut" }}
            className="md:col-span-7 relative overflow-hidden rounded-xl bg-[#0a1f44] text-white shadow-[0_18px_42px_-10px_rgba(10,31,68,0.38)] hover:shadow-[0_24px_52px_-12px_rgba(10,31,68,0.48)] transition-all duration-300 border border-[#1B74BB]/30 flex flex-col justify-between group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-[#1B74BB]/25 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-16 h-56 w-56 rounded-full bg-[#FCC200]/10 blur-3xl"
            />

            <div className="relative p-6 sm:p-8 grid grid-cols-1 sm:grid-cols-12 gap-6 items-center h-full">
              <div className="sm:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 border border-white/15 text-xs font-bold tracking-wider uppercase text-[#FCC200]">
                  <Target className="w-3.5 h-3.5" />
                  <span>01 · Exclusive Focus</span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white leading-snug">
                  100% FoxESS Focus
                </h3>

                <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                  We don&apos;t divide our battery installation attention across
                  competing brands. FoxESS is our exclusive battery installation
                  speciality.
                </p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal("FoxESS Specialist Consultation")
                    }
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#FCC200] hover:bg-[#eab308] text-[#0a1f44] font-bold text-sm transition-colors shadow-sm cursor-pointer"
                  >
                    <span>Book a FoxESS Assessment</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </motion.article>

          {/* 02 · Hands-on Installation Experience (Photo Stage Bento Card) */}
          <motion.article
            {...cardReveal}
            transition={{ duration: 0.45, delay: 0.06, ease: "easeOut" }}
            className="md:col-span-5 rounded-2xl bg-white border border-slate-200/80 shadow-[0_14px_34px_-10px_rgba(10,31,68,0.16)] hover:shadow-[0_22px_46px_-12px_rgba(10,31,68,0.24)] transition-all duration-300 overflow-hidden flex flex-col group"
          >
            <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
              <img
                src={installationImg}
                alt="Solearth technician installing a FoxESS battery system in an Australian home"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/55 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 text-[#0a1f44] text-xs font-bold shadow-sm">
                <Wrench className="w-3.5 h-3.5 text-[#1B74BB]" />
                <span>02 · Field Experience</span>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 flex-1 flex flex-col justify-center space-y-2">
              <h3 className="text-xl font-serif font-bold text-[#0a1f44]">
                Hands-on Installation Experience
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Every battery installation we complete is based on FoxESS. Our
                experience comes from working with the products in real homes,
                not simply reading product brochures.
              </p>
            </div>
          </motion.article>

          {/* 03 · Understanding the Entire System (Interactive Architecture Bento Card) */}
          <motion.article
            {...cardReveal}
            transition={{ duration: 0.45, delay: 0.1, ease: "easeOut" }}
            className="md:col-span-4 rounded-2xl bg-white border border-slate-200/80 shadow-[0_14px_34px_-10px_rgba(10,31,68,0.16)] hover:shadow-[0_22px_46px_-12px_rgba(10,31,68,0.24)] transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className="p-5 bg-slate-50/90 border-b border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#1B74BB]">
                  <Cpu className="w-4 h-4" />
                  <span>03 · System Architecture</span>
                </span>
                <span className="h-2 w-2 rounded-full bg-[#FCC200]" />
              </div>

              <div className="flex flex-wrap gap-2">
                {SYSTEM_PILLARS.map((pillar, idx) => {
                  const isActive = activePillar === idx;
                  return (
                    <button
                      key={pillar}
                      type="button"
                      onClick={() => setActivePillar(idx)}
                      className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        isActive
                          ? "bg-[#0a1f44] text-white shadow-sm"
                          : "bg-white text-slate-700 border border-slate-200 hover:border-[#1B74BB]/50"
                      }`}
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          isActive ? "text-[#FCC200]" : "text-[#1B74BB]"
                        }`}
                      />
                      <span>{pillar}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-center space-y-2">
              <h3 className="text-xl font-serif font-bold text-[#0a1f44]">
                Understanding the Entire System
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We understand the importance of battery sizing, inverter
                compatibility, existing solar systems, backup requirements and
                electrical configurations.
              </p>
            </div>
          </motion.article>

          {/* 04 · Quality Workmanship (Photo Stage Bento Card) */}
          <motion.article
            {...cardReveal}
            transition={{ duration: 0.45, delay: 0.14, ease: "easeOut" }}
            className="md:col-span-4 rounded-2xl bg-white border border-slate-200/80 shadow-[0_14px_34px_-10px_rgba(10,31,68,0.16)] hover:shadow-[0_22px_46px_-12px_rgba(10,31,68,0.24)] transition-all duration-300 overflow-hidden flex flex-col group"
          >
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={workmanshipImg}
                alt="Neat and compliant FoxESS battery and inverter wall installation"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/50 via-transparent to-transparent" />
              <div className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/95 text-[#0a1f44] text-xs font-bold shadow-sm">
                <ShieldCheck className="w-3.5 h-3.5 text-[#1B74BB]" />
                <span>04 · Compliant Finish</span>
              </div>
            </div>

            <div className="p-6 border-t border-slate-100 flex-1 flex flex-col justify-center space-y-2">
              <h3 className="text-xl font-serif font-bold text-[#0a1f44]">
                Quality Workmanship
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                We take pride in professional installations, neat cable
                management, correct positioning, electrical safety and compliant
                workmanship.
              </p>
            </div>
          </motion.article>

          {/* 05 · A Specialist You Can Speak To (Direct Specialist Bento Card) */}
          <motion.article
            {...cardReveal}
            transition={{ duration: 0.45, delay: 0.18, ease: "easeOut" }}
            className="md:col-span-4 rounded-2xl bg-white border border-slate-200/80 shadow-[0_14px_34px_-10px_rgba(10,31,68,0.16)] hover:shadow-[0_22px_46px_-12px_rgba(10,31,68,0.24)] transition-all duration-300 overflow-hidden flex flex-col"
          >
            <div className="p-5 bg-gradient-to-br from-[#0a1f44] to-[#133368] text-white border-b border-slate-100 space-y-3">
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/10 text-[#FCC200] text-xs font-bold uppercase tracking-wider">
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>05 · Direct Advice</span>
                </span>
                <span className="text-[11px] font-semibold text-slate-300">
                  No Generic Sales Scripts
                </span>
              </div>

              <div className="rounded-xl bg-white/10 border border-white/15 p-3.5 space-y-1.5">
                <p className="text-xs font-semibold text-[#FCC200]">
                  FoxESS Product Specialist
                </p>
                <p className="text-xs text-slate-100 leading-relaxed">
                  &ldquo;Let&apos;s review your inverter model, tariff, and
                  backup circuits so your FoxESS battery fits your home
                  cleanly.&rdquo;
                </p>
              </div>
            </div>

            <div className="p-6 flex-1 flex flex-col justify-center space-y-2">
              <h3 className="text-xl font-serif font-bold text-[#0a1f44]">
                A Specialist You Can Speak To
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">
                Customers should be able to speak with someone who understands
                the FoxESS system they are purchasing, rather than being passed
                between people unfamiliar with the product.
              </p>
            </div>
          </motion.article>

          {/* 06 · Support Beyond Installation (Full-Width Anchor Bento Card) */}
          <motion.article
            {...cardReveal}
            transition={{ duration: 0.45, delay: 0.22, ease: "easeOut" }}
            className="md:col-span-12 rounded-2xl bg-white border border-slate-200/80 shadow-[0_14px_34px_-10px_rgba(10,31,68,0.16)] hover:shadow-[0_22px_46px_-12px_rgba(10,31,68,0.24)] transition-all duration-300 overflow-hidden grid grid-cols-1 lg:grid-cols-12 group"
          >
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-center space-y-4">
              <div className="inline-flex items-center gap-2 self-start px-3 py-1 rounded-full bg-[#1B74BB]/10 text-[#1B74BB] text-xs font-bold uppercase tracking-wider">
                <HeadphonesIcon className="w-3.5 h-3.5" />
                <span>06 · Ongoing Care &amp; Handover</span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-serif font-bold text-[#0a1f44]">
                Support Beyond Installation
              </h3>

              <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
                Our relationship with customers should not end when the
                installation is completed. We want customers to understand their
                system and know who to contact when they need assistance.
              </p>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    openQuoteModal("FoxESS Support & Consultation")
                  }
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#0a1f44] hover:bg-[#1B74BB] text-white font-semibold text-sm transition-colors cursor-pointer"
                >
                  <span>Speak With Our FoxESS Team</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <span className="text-xs font-semibold text-slate-500">
                  Commissioning walkthrough &amp; app monitoring guidance
                  included
                </span>
              </div>
            </div>

            <div className="lg:col-span-5 relative min-h-[220px] lg:min-h-full bg-slate-100 overflow-hidden">
              <img
                src={commissioningImg}
                alt="Solearth specialist walking a homeowner through FoxESS system commissioning and monitoring"
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-white/25 via-transparent to-transparent lg:from-white/40" />
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
