import PixelTransition from '../../components/PixelTransition';
import { Target, Wrench, Cpu, ShieldCheck, MessageSquare, HeadphonesIcon } from 'lucide-react';
import showcaseBatteries from '../../assets/FoxESS/showcase-batteries.webp';
import showcaseComplete from '../../assets/FoxESS/showcase-complete.webp';
import phase1Img from '../../assets/FoxESS/phase-01-assessment.webp';
import phase2Img from '../../assets/FoxESS/phase-02-design.webp';
import phase3Img from '../../assets/FoxESS/phase-03-installation.webp';
import phase4Img from '../../assets/FoxESS/phase-04-commissioning.webp';

const reasons = [
  {
    title: '100% FoxESS Specialisation',
    desc: "We don't divide our battery installation attention across competing brands. FoxESS is our exclusive battery installation speciality.",
    icon: Target,
    image: showcaseBatteries,
  },
  {
    title: 'Hands-On Installation Experience',
    desc: 'Every battery installation we complete is based on FoxESS. Our experience comes from working with the products in real homes, not simply reading product brochures.',
    icon: Wrench,
    image: phase3Img,
  },
  {
    title: 'Expert System Configuration',
    desc: 'We understand battery sizing, inverter compatibility, existing solar systems, backup requirements and electrical configurations.',
    icon: Cpu,
    image: phase2Img,
  },
  {
    title: 'Professional Workmanship',
    desc: 'We take pride in neat cable management, correct equipment positioning, electrical safety and compliant workmanship.',
    icon: ShieldCheck,
    image: showcaseComplete,
  },
  {
    title: 'Dedicated Customer Support',
    desc: 'Speak directly with someone who understands the FoxESS system you are purchasing, rather than being passed between unfamiliar teams.',
    icon: MessageSquare,
    image: phase1Img,
  },
  {
    title: 'Support Beyond Installation',
    desc: 'Our relationship does not end when installation is complete. We help you understand your FoxESS system and stay available when you need assistance.',
    icon: HeadphonesIcon,
    image: phase4Img,
  },
];

export default function WhyUsSection() {
  return (
    <section id="why-us" className="py-10 md:py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Heading */}
        <div className="text-center mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2.5">
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
            <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">OUR ADVANTAGE</span>
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif max-w-3xl mx-auto font-bold leading-tight text-[#0a1f44] tracking-tight">
            Why Choose Solearth for FoxESS Battery Installations?
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-slate-900 max-w-7xl mx-auto">
            Discover the difference of working with a dedicated FoxESS battery installation specialist.
          </p>
        </div>

        {/* Reasons Grid with Pixel Transition Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((r) => (
            <PixelTransition
              key={r.title}
              gridSize={20}
              pixelColor="#1B74BB"
              animationStepDuration={0.4}
              aspectRatio="75%"
              className="w-full rounded-lg border border-slate-300 shadow-lg shadow-black hover:shadow-xl hover:border-[#1B74BB]/35 transition-all duration-300 overflow-hidden bg-slate-900"
              firstContent={
                <div className="relative w-full h-full group overflow-hidden">
                  {/* Dark gradient tint overlay */}
                  <div className="absolute inset-0 bg-slate-950/40 transition-colors duration-300 group-hover:bg-slate-950/25 z-10" />
                  <img
                    src={r.image}
                    alt={r.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 scale-105 group-hover:scale-100"
                  />
                  {/* Title overlay */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 bg-linear-to-t from-slate-950/90 via-slate-950/40 to-transparent text-left z-20">
                    <div className="flex items-center gap-3">
                      <span className="p-2 bg-white/10 rounded-xl backdrop-blur-xs text-[#FCC200] filter drop-shadow-md">
                        <r.icon className="w-6 h-6 stroke-2" />
                      </span>
                      <h3 className="text-2xl md:text-3xl font-serif font-semibold text-white tracking-tight filter drop-shadow-md">
                        {r.title}
                      </h3>
                    </div>
                  </div>
                </div>
              }
              secondContent={
                <div className="w-full h-full p-6 bg-linear-to-br from-[#0a1f44] to-[#122e60] text-left flex flex-col justify-between border-2 border-[#1B74BB]/30 rounded-3xl relative overflow-hidden">
                  {/* Subtle technical grid background line pattern */}
                  <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-size-[14px_24px]" />

                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <span className="p-2.5 bg-white/5 border border-white/10 rounded-2xl text-[#FCC200]">
                        <r.icon className="w-8 h-8 stroke-[1.75]" />
                      </span>
                      <span className="h-1.5 w-6 bg-[#FCC200] rounded-full animate-pulse" />
                    </div>
                    <h3 className="text-2xl md:text-3xl font-serif font-semibold text-white tracking-tight mb-2">
                      {r.title}
                    </h3>
                    <p className="text-sm md:text-base leading-relaxed text-slate-200">
                      {r.desc}
                    </p>
                  </div>

                  <div className="flex items-center gap-1.5 text-[#28A8E4] text-[10px] font-black uppercase tracking-wider mt-4">
                    <span>FoxESS Specialist Standard</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#FCC200]" />
                  </div>
                </div>
              }
            />
          ))}
        </div>
      </div>
    </section>
  );
}
