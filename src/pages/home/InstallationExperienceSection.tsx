import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowRight,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Expand,
  MapPin,
  ShieldCheck,
  X,
  Zap,
} from "lucide-react";
import { useQuoteModal } from "../../components/QuoteModal";
import projectImg1 from "../../assets/FoxESS/showcase-complete.webp";
import projectImg2 from "../../assets/FoxESS/phase-03-installation.webp";
import projectImg3 from "../../assets/FoxESS/showcase-batteries.webp";
import projectImg4 from "../../assets/FoxESS/foxess-battery-section.webp";

interface FoxessProject {
  id: string;
  tag: string;
  title: string;
  batteryModel: string;
  capacity: string;
  inverterModel: string;
  location: string;
  image: string;
  imageAlt: string;
  summary: string;
  highlights: string[];
}

const COMPLETED_PROJECTS: FoxessProject[] = [
  {
    id: "parramatta-eq4800",
    tag: "GARAGE WALL INSTALL",
    title: "Modular EQ4800 Family Home Storage",
    batteryModel: "FoxESS EQ4800 (4 Modules)",
    capacity: "19.2 kWh",
    inverterModel: "FoxESS H1-5.0-E Hybrid",
    location: "Parramatta, NSW",
    image: projectImg1,
    imageAlt:
      "Completed FoxESS EQ4800 battery stack and H1 hybrid inverter installed neatly in a Parramatta garage",
    summary:
      "Clean single-phase hybrid retrofit mounted on an internal brick garage wall with compliant conduit routing and dedicated backup circuit.",
    highlights: [
      "Neat surface-mounted conduit & isolators",
      "Essential circuits backup configured",
      "Full FoxCloud app commissioning",
    ],
  },
  {
    id: "castle-hill-ecs4300",
    tag: "THREE-PHASE UPGRADE",
    title: "High-Capacity Three-Phase Home System",
    batteryModel: "FoxESS ECS4300H (4 Modules)",
    capacity: "17.2 kWh",
    inverterModel: "FoxESS H3-10.0-E 3-Phase",
    location: "Castle Hill, NSW",
    image: projectImg2,
    imageAlt:
      "Solearth technician completing a FoxESS three-phase battery and hybrid inverter installation in Castle Hill",
    summary:
      "Full three-phase energy storage upgrade engineered to cover evening ducted air-conditioning, EV charging, and peak-tariff offset.",
    highlights: [
      "Balanced 3-phase export & load management",
      "Weather-rated clearance & bollard protection",
      "Tested under full household load",
    ],
  },
  {
    id: "penrith-mira-hv26",
    tag: "MODULAR STACK",
    title: "Expandable Mira HV26 Battery Array",
    batteryModel: "FoxESS Mira HV26 (8 Modules)",
    capacity: "20.8 kWh",
    inverterModel: "FoxESS KH8 Hybrid",
    location: "Penrith, NSW",
    image: projectImg3,
    imageAlt:
      "FoxESS Mira HV26 modular battery tower paired with a FoxESS hybrid inverter in Penrith",
    summary:
      "High-capacity modular stack designed for maximum solar self-consumption and reliable overnight storage in Western Sydney.",
    highlights: [
      "Stackable high-voltage architecture",
      "Clean wall layout with zero loose cabling",
      "Zero-export & TOU schedule tuned",
    ],
  },
  {
    id: "liverpool-ep11",
    tag: "RETROFIT & BACKUP",
    title: "Dual EP11 Wall-Mounted Battery System",
    batteryModel: "FoxESS EP11 (Dual Unit)",
    capacity: "20.72 kWh",
    inverterModel: "FoxESS H1-6.0-E Hybrid",
    location: "Liverpool, NSW",
    image: projectImg4,
    imageAlt:
      "Dual FoxESS EP11 battery and hybrid inverter installation on a residential garage wall in Liverpool",
    summary:
      "Slimline wall-mounted dual EP11 setup delivering 20.72 kWh of usable storage while preserving garage floor space.",
    highlights: [
      "IP65-rated slimline wall mounting",
      "Seamless existing solar array integration",
      "Handover walkthrough with homeowner",
    ],
  },
];

export default function InstallationExperienceSection() {
  const { openQuoteModal } = useQuoteModal();
  const [selectedProject, setSelectedProject] = useState<FoxessProject | null>(
    null,
  );

  return (
    <section
      id="foxess-installations"
      aria-label="Our FoxESS Installation Experience"
      className="py-16 md:py-24 bg-[#f7f9fc] border-b border-slate-200/70 text-[#0a1f44]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12 md:space-y-14">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-3xl space-y-3.5">
            <div className="inline-flex items-center space-x-2.5">
              <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
              <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">
                OUR FOXESS INSTALLATION EXPERIENCE
              </span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[2.75rem] font-serif font-extrabold text-[#0a1f44] tracking-tight leading-[1.15]">
              We Don&apos;t Just Talk About FoxESS. We Install It Every Day.
            </h2>

            <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl">
              Explore a selection of completed residential FoxESS battery and
              hybrid inverter installations across Sydney &amp; NSW—built with
              compliant cabling, clean positioning, and proven real-world
              performance.
            </p>
          </div>

          <div className="shrink-0">
            <button
              type="button"
              onClick={() => openQuoteModal("FoxESS Installation Quote")}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#0a1f44] hover:bg-[#1B74BB] text-white font-bold text-sm transition-colors shadow-sm cursor-pointer"
            >
              <span>Request a FoxESS Site Assessment</span>
              <ArrowRight className="w-4 h-4 text-[#FCC200]" />
            </button>
          </div>
        </div>

        {/* Completed Installations Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {COMPLETED_PROJECTS.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{
                duration: 0.45,
                delay: idx * 0.06,
                ease: "easeOut",
              }}
              className="group rounded-2xl bg-white border border-slate-200/80 shadow-[0_14px_34px_-10px_rgba(10,31,68,0.16)] hover:shadow-[0_22px_46px_-12px_rgba(10,31,68,0.24)] transition-all duration-300 overflow-hidden flex flex-col"
            >
              {/* Installation Photograph */}
              <div className="relative h-64 sm:h-95 overflow-hidden bg-slate-100">
                <img
                  src={project.image}
                  alt={project.imageAlt}
                  loading="lazy"
                  className="w-full h-full object-fill transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f44]/75 via-[#0a1f44]/15 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#0a1f44]/90 backdrop-blur-md text-[#FCC200] text-[11px] font-bold tracking-wider uppercase shadow-sm">
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>{project.tag}</span>
                  </span>

                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    aria-label={`Inspect ${project.title} installation photo`}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/95 hover:bg-[#FCC200] text-[#0a1f44] text-xs font-bold shadow-sm transition-colors cursor-pointer"
                  >
                    <Expand className="w-3.5 h-3.5" />
                    <span>Inspect</span>
                  </button>
                </div>

                {/* Bottom Location & Capacity Overlay */}
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-3 text-white">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-white/15 backdrop-blur-md border border-white/20 text-xs font-semibold">
                    <MapPin className="w-3.5 h-3.5 text-[#FCC200]" />
                    <span>{project.location}</span>
                  </div>

                  <div className="px-3 py-1 rounded-lg bg-[#FCC200] text-[#0a1f44] text-xs font-extrabold shadow-sm">
                    {project.capacity} Storage
                  </div>
                </div>
              </div>

              {/* Technical Specifications & Details */}
              <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                <div className="space-y-2.5">
                  <h3 className="text-xl sm:text-2xl font-serif font-bold text-[#0a1f44] leading-snug">
                    {project.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {project.summary}
                  </p>
                </div>

                {/* 4 Required Project Specs Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-slate-100">
                  <div className="rounded-xl bg-[#f7f9fc] border border-slate-200/70 px-3.5 py-2.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <BatteryCharging className="w-3.5 h-3.5 text-[#1B74BB]" />
                      FoxESS Battery Model
                    </span>
                    <p className="text-sm font-bold text-[#0a1f44] mt-0.5">
                      {project.batteryModel}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f7f9fc] border border-slate-200/70 px-3.5 py-2.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <Zap className="w-3.5 h-3.5 text-[#FCC200]" />
                      Storage Capacity
                    </span>
                    <p className="text-sm font-bold text-[#0a1f44] mt-0.5">
                      {project.capacity}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f7f9fc] border border-slate-200/70 px-3.5 py-2.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <Cpu className="w-3.5 h-3.5 text-[#1B74BB]" />
                      Inverter Model
                    </span>
                    <p className="text-sm font-bold text-[#0a1f44] mt-0.5">
                      {project.inverterModel}
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#f7f9fc] border border-slate-200/70 px-3.5 py-2.5">
                    <span className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-slate-500">
                      <MapPin className="w-3.5 h-3.5 text-[#1B74BB]" />
                      Installation Location
                    </span>
                    <p className="text-sm font-bold text-[#0a1f44] mt-0.5">
                      {project.location}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Lightbox Modal for Inspecting Installation Quality */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedProject.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0a1f44]/80 backdrop-blur-sm p-4"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-4xl rounded-3xl bg-white text-[#0a1f44] shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-12"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close installation preview"
              className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-[#0a1f44] text-white hover:bg-[#1B74BB] flex items-center justify-center shadow-md cursor-pointer transition-colors"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="md:col-span-7 bg-slate-100 min-h-[260px] md:min-h-[420px]">
              <img
                src={selectedProject.image}
                alt={selectedProject.imageAlt}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between space-y-5">
              <div className="space-y-3">
                <span className="inline-block px-3 py-1 rounded-full bg-[#FCC200]/20 text-[#0a1f44] text-[11px] font-bold uppercase tracking-wider">
                  {selectedProject.location}
                </span>
                <h3 className="text-2xl font-serif font-bold text-[#0a1f44]">
                  {selectedProject.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {selectedProject.summary}
                </p>

                <div className="space-y-2 pt-2 border-t border-slate-100 text-xs">
                  <p>
                    <span className="font-bold text-slate-500">Battery: </span>
                    <span className="font-bold text-[#0a1f44]">
                      {selectedProject.batteryModel} ({selectedProject.capacity}
                      )
                    </span>
                  </p>
                  <p>
                    <span className="font-bold text-slate-500">Inverter: </span>
                    <span className="font-bold text-[#0a1f44]">
                      {selectedProject.inverterModel}
                    </span>
                  </p>
                </div>

                <ul className="space-y-2 pt-2">
                  {selectedProject.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#1B74BB] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => {
                  const title = selectedProject.title;
                  setSelectedProject(null);
                  openQuoteModal(`Similar to ${title}`);
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#FCC200] hover:bg-[#eab308] text-[#0a1f44] font-bold text-sm transition-colors shadow-sm cursor-pointer"
              >
                <span>Quote a Similar FoxESS System</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
