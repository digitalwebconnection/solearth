import { useState } from "react";
import { useToast } from "../ui/Toast";
import { WEB3FORMS_KEY, WEB3FORMS_SUBMIT_URL, isWeb3FormsConfigured } from "../../config/web3forms";
import {
  PhoneCall,
  FileEdit,
  HardHat,
  Radio,
  CheckCircle,
  ChevronRight,
  HeartHandshake,
  X,
} from "lucide-react";

import phase1Img from "../../assets/FoxESS/phase-01-assessment.webp";
import phase2Img from "../../assets/FoxESS/phase-02-design.webp";
import phase3Img from "../../assets/FoxESS/phase-03-installation.webp";
import phase4Img from "../../assets/FoxESS/phase-04-commissioning.webp";

interface StepData {
  num: string;
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  popupTopLabel: string;
  popupHeading: string;
  desc: string;
  image: string;
  imageAlt: string;
  bulletPoints: string[];
}

export default function Process() {
  const steps: StepData[] = [
    {
      num: "01",
      icon: PhoneCall,
      title: "Energy Assessment",
      popupTopLabel: "PHASE 01 · INITIAL CONSULTATION",
      popupHeading: "Understanding Your Energy Needs",
      desc: "Our team begins by understanding your household's energy consumption, electricity bills and existing solar setup. We assess your requirements to identify the right FoxESS battery storage solution for your home.",
      image: phase1Img,
      imageAlt: "Australian homeowner discussing energy requirements with a solar battery specialist",
      bulletPoints: [
        "Household Energy Consumption Assessment",
        "Existing Solar System Evaluation",
        "Electricity Usage & Bill Analysis",
        "Battery Storage Requirement Assessment",
      ],
    },
    {
      num: "02",
      icon: FileEdit,
      title: "Custom System Design",
      popupTopLabel: "PHASE 02 · SYSTEM PLANNING",
      popupHeading: "Custom FoxESS System Design",
      desc: "Our team develops a tailored FoxESS battery configuration based on your household energy needs. We consider battery capacity, inverter compatibility, electrical requirements and installation positioning to plan an efficient system.",
      image: phase2Img,
      imageAlt: "Engineer reviewing FoxESS battery and inverter system specifications on a computer",
      bulletPoints: [
        "Custom FoxESS Battery Configuration",
        "Hybrid Inverter Compatibility Assessment",
        "Battery Capacity & System Sizing",
        "Detailed Installation Planning",
      ],
    },
    {
      num: "03",
      icon: HardHat,
      title: "Professional Installation",
      popupTopLabel: "PHASE 03 · INSTALLATION",
      popupHeading: "Expert FoxESS Battery Installation",
      desc: "Our installation team brings your planned FoxESS energy storage system to life. We focus on professional equipment placement, organised electrical connections and quality workmanship throughout the installation process.",
      image: phase3Img,
      imageAlt: "Professional electrician installing a FoxESS battery and inverter in an Australian residential garage",
      bulletPoints: [
        "Professional FoxESS Battery Installation",
        "Hybrid Inverter Setup & Integration",
        "Neat Electrical Connections & Cable Management",
        "Electrical Safety & Installation Checks",
      ],
    },
    {
      num: "04",
      icon: Radio,
      title: "Commissioning & Support",
      popupTopLabel: "PHASE 04 · SYSTEM ACTIVATION",
      popupHeading: "System Commissioning & Ongoing Support",
      desc: "Once installation is complete, we perform system testing and commissioning to help ensure your FoxESS battery system operates as intended. We also help customers understand their system and provide support beyond installation.",
      image: phase4Img,
      imageAlt: "FoxESS battery system fully installed while a specialist checks system operation using a tablet",
      bulletPoints: [
        "FoxESS System Testing & Commissioning",
        "Battery & Inverter Operation Checks",
        "System Handover & Customer Guidance",
        "Post-Installation Support",
      ],
    },
  ];

  const toast = useToast();
  const [showPopup, setShowPopup] = useState(false);
  const [selectedStep, setSelectedStep] = useState<StepData | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleProposalSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!isWeb3FormsConfigured) {
      console.error("[Web3Forms] Cannot submit: missing VITE_WEB3FORMS_ACCESS_KEY.");
      toast.error("Form submissions are currently unavailable.");
      return;
    }
    setIsSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      formData.append("access_key", WEB3FORMS_KEY);
      formData.append(
        "subject",
        "New FoxESS Proposal Request via Process Timeline Modal",
      );

      const response = await fetch(WEB3FORMS_SUBMIT_URL, {
        method: "POST",
        body: formData,
      });
      const data = await response.json();
      if (data.success) {
        setShowPopup(false);
        toast.success(
          "Thank you! Our engineering team will contact you shortly.",
        );
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } catch {
      toast.error("Network error. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="process"
      aria-label="FoxESS Battery Installation Process"
      className="relative overflow-hidden py-10"
    >
      {/* Decorative timeline line behind card headers on desktop */}
      <div className="hidden lg:block absolute left-[12%] right-[12%] top-65 h-0.5 border-t border-dashed border-slate-200 z-0" />

      {/* Ambient background glow spots */}
      <div className="absolute top-1/4 left-0 w-96 h-96 bg-[#28A8E4]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-0 w-96 h-96 bg-[#1B74BB]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header section */}
        <div className="text-center max-w-7xl mx-auto md:mb-20 mb-10 space-y-4">
          <div className="flex items-center justify-center space-x-2.5">
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full animate-pulse" />
            <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">
              Our FoxESS Installation Process
            </span>
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full animate-pulse" />
          </div>
          <h2 className="text-3xl md:text-5xl font-black leading-tight text-slate-900 tracking-tight">
            Your Seamless Journey <br /> to FoxESS Energy Storage
          </h2>
          <p className="text-black text-sm sm:text-base leading-relaxed">
            From energy assessment and custom FoxESS design to professional installation and commissioning, we deliver a seamless battery installation experience.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
          {steps.map((step) => {
            const Icon = step.icon;
            return (
              <div
                key={step.num}
                className="bg-white border border-slate-400 hover:border-[#1B74BB]/40 rounded-lg p-4 shadow-lg hover:shadow-xl shadow-black hover:-translate-y-1 transition-all duration-300 relative group flex flex-col justify-between min-h-75 z-10"
              >
                <div className="space-y-5">
                  {/* Top Image Container */}
                  <div className="relative h-36 rounded-lg overflow-hidden shadow-sm">
                    <img
                      src={step.image}
                      alt={step.imageAlt}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 to-transparent" />

                    {/* Floating Icon Badge */}
                    <div className="absolute bottom-3 left-3 h-10 w-10 rounded-xl bg-white text-[#1B74BB] flex items-center justify-center shadow-md">
                      <Icon className="w-5 h-5" />
                    </div>

                    {/* Step Number Badge */}
                    <span className="absolute top-3 right-3 text-2xl font-black text-white/30 tracking-tight leading-none group-hover:text-white/60 transition-colors">
                      {step.num}
                    </span>
                  </div>

                  {/* Text Details - Only Title */}
                  <div className="space-y-2 text-left">
                    <span className="text-[10px] font-extrabold text-slate-800 uppercase tracking-widest">
                      Phase {step.num}
                    </span>
                    <h3 className="text-base font-extrabold text-slate-900 group-hover:text-[#1B74BB] transition-colors duration-300 leading-snug">
                      {step.title}
                    </h3>
                  </div>
                </div>

                {/* Read More button at the bottom */}
                <div className="pt-2 text-left border-t border-slate-100/60">
                  <button
                    onClick={() => setSelectedStep(step)}
                    className="inline-flex items-center gap-1 text-xs font-extrabold text-[#1B74BB] hover:text-[#28A8E4] transition-colors cursor-pointer group/btn"
                  >
                    <span>Read Details</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA bottom section */}
        <div className="mt-16 text-center">
          <button
            onClick={() => {
              setShowPopup(true);
            }}
            className="inline-flex items-center gap-2 px-8 py-4 bg-linear-to-r from-yellow-500 to-amber-500 hover:opacity-95 text-white font-extrabold text-sm rounded-2xl shadow-lg shadow-orange-500/20 transition-all cursor-pointer hover:scale-[1.01]"
          >
            <span>Get Your Free Proposal</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Step Detail Modal */}
      {selectedStep && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9998,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px",
          }}
        >
          {/* Backdrop */}
          <div
            style={{ position: "fixed", inset: 0, zIndex: 0 }}
            className="bg-slate-900/70 backdrop-blur-sm"
            onClick={() => setSelectedStep(null)}
          />

          {/* Modal panel — 3-zone: header | scrollable body | footer */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              maxHeight: "min(95svh, 680px)",
            }}
            className="max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#2AA9E4] to-[#1B74BB]" />

            {/* ── STICKY HEADER ── */}
            <div className="shrink-0 px-4 pt-5 pb-3 border-b border-slate-100">
              {/* Close btn */}
              <button
                onClick={() => setSelectedStep(null)}
                className="absolute top-3 right-3 p-1.5 rounded-full text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>

              {/* Phase badge + title */}
              <div className="flex items-center gap-2 mb-1 pr-8">
                <span className="text-[10px] font-black text-[#1B74BB] uppercase tracking-widest">
                  {selectedStep.popupTopLabel}
                </span>
              </div>
              <h3 className="text-lg font-black text-slate-900 tracking-tight leading-tight">
                {selectedStep.popupHeading}
              </h3>
            </div>

            {/* ── SCROLLABLE BODY ── */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3 space-y-3">
              {/* Image */}
              <div className="relative h-36 sm:h-48 rounded-xl overflow-hidden shadow-sm shrink-0">
                <img
                  src={selectedStep.image}
                  alt={selectedStep.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/60 to-transparent" />
                <div className="absolute bottom-2 left-2 h-8 w-8 rounded-lg bg-white text-[#1B74BB] flex items-center justify-center shadow-md">
                  {(() => {
                    const I = selectedStep.icon;
                    return <I className="w-4 h-4" />;
                  })()}
                </div>
                <span className="absolute top-2 right-2 text-xl font-black text-white/25 leading-none">
                  {selectedStep.num}
                </span>
              </div>

              {/* Description */}
              <p className="text-slate-700 text-sm leading-relaxed">
                {selectedStep.desc}
              </p>

              {/* Key Deliverables */}
              <div className="pt-2 border-t border-slate-100 space-y-2">
                <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-wider">
                  Key Deliverables
                </h4>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedStep.bulletPoints.map((point, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-1.5 text-xs font-semibold text-slate-700 leading-snug"
                    >
                      <CheckCircle className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ── STICKY FOOTER ── */}
            <div className="shrink-0 px-4 pb-4 pt-2.5 border-t border-slate-100 flex justify-end bg-white">
              <button
                onClick={() => setSelectedStep(null)}
                className="px-5 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Premium Popup Modal */}
      {showPopup && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9998,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: "12px",
          }}
        >
          {/* Backdrop */}
          <div
            style={{ position: "fixed", inset: 0, zIndex: 0 }}
            className="bg-slate-900/65 backdrop-blur-sm"
            onClick={() => setShowPopup(false)}
          />

          {/* Modal panel */}
          <div
            style={{
              position: "relative",
              zIndex: 1,
              width: "100%",
              maxHeight: "min(95svh, 560px)",
            }}
            className="max-w-sm bg-white rounded-2xl shadow-2xl border border-slate-100 flex flex-col overflow-hidden"
          >
            {/* Top accent */}
            <div className="absolute top-0 left-0 right-0 h-1 bg-linear-to-r from-[#2AA9E4] to-[#1B74BB]" />

            {/* ── STICKY HEADER ── */}
            <div className="shrink-0 px-4 pt-5 pb-3 border-b border-slate-100 text-center">
              <button
                onClick={() => setShowPopup(false)}
                className="absolute top-3 right-3 p-1.5 rounded-full text-slate-500 hover:bg-slate-100 transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="h-10 w-10 rounded-xl bg-orange-50 text-orange-500 flex items-center justify-center mx-auto mb-2 shadow-sm">
                <HeartHandshake className="h-5 w-5" />
              </div>
              <h3 className="text-base font-black text-blue-950 leading-tight">
                Get Your Free Proposal
              </h3>
              <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                Our FoxESS installation specialists will design your custom battery plan.
              </p>
            </div>

            {/* ── SCROLLABLE BODY / FORM ── */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-4 py-3">
              <form
                id="proposal-form"
                onSubmit={handleProposalSubmit}
                className="space-y-3"
              >
                <input type="checkbox" name="botcheck" hidden tabIndex={-1} autoComplete="off" />
                {/* Name + Phone — 2-col always */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="min-w-0">
                    <label className="block text-[9px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Name *
                    </label>
                    <input
                      type="text"
                      required
                      name="name"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[#1B74BB] focus:ring-1 focus:ring-[#1B74BB] outline-none text-sm text-slate-800 bg-slate-50"
                      placeholder="John Doe"
                    />
                  </div>
                  <div className="min-w-0">
                    <label className="block text-[9px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      name="phone"
                      className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[#1B74BB] focus:ring-1 focus:ring-[#1B74BB] outline-none text-sm text-slate-800 bg-slate-50"
                      placeholder="0400 123 456"
                    />
                  </div>
                </div>

                {/* Email */}
                <div>
                  <label className="block text-[9px] font-bold text-slate-600 uppercase tracking-wider mb-1">
                    Email *
                  </label>
                  <input
                    type="email"
                    required
                    name="email"
                    className="w-full px-3 py-2 rounded-lg border border-slate-200 focus:border-[#1B74BB] focus:ring-1 focus:ring-[#1B74BB] outline-none text-sm text-slate-800 bg-slate-50"
                    placeholder="john@example.com"
                  />
                </div>
              </form>
            </div>

            {/* ── STICKY FOOTER / SUBMIT ── */}
            <div className="shrink-0 px-4 pb-5 pt-2.5 border-t border-slate-100 bg-white">
              <button
                type="submit"
                form="proposal-form"
                disabled={isSubmitting || !isWeb3FormsConfigured}
                className="w-full py-2.5 bg-linear-to-r from-orange-500 to-amber-500 hover:opacity-95 active:scale-[0.98] text-white font-extrabold text-sm rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Sending..." : "Send Proposal Request"}
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
