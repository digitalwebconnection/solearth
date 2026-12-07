import { useState } from "react";
import {
  Zap,
  ShieldCheck,
  DollarSign,
  Sun,
  Cpu,
  Home,
  BatteryCharging,
  ArrowRight,
} from "lucide-react";
import { motion } from "framer-motion";
import foxessBatterySectionImg from "../../assets/FoxESS/foxess-battery-section.webp";
import { useQuoteModal } from "../../components/QuoteModal";

const NSW_IMPORT_RATE = 0.35; // $/kWh AUD
const NSW_FIT_RATE = 0.06; // $/kWh AUD
const DAILY_HOME_USAGE_KWH = 24;
const DAILY_SOLAR_GEN_KWH = 26;

export default function BatterySection() {
  const [activeMode, setActiveMode] = useState<"grid" | "battery">("battery");
  const [selectedCapacity, setSelectedCapacity] = useState<number>(10);
  const [hoveredHotspot, setHoveredHotspot] = useState<number | null>(null);
  const { openQuoteModal } = useQuoteModal();

  const hotspots = [
    {
      id: 1,
      top: "18%",
      left: "48%",
      label: "FoxESS Hybrid Inverter",
      desc: "Intelligently manages solar, battery storage and grid power",
    },
    {
      id: 2,
      top: "56%",
      left: "56%",
      label: "Modular Battery Storage",
      desc: "Expandable FoxESS battery modules tailored to your home",
    },
    {
      id: 3,
      top: "80%",
      left: "46%",
      label: "Intelligent Energy Management",
      desc: "Smart energy control and compatible backup support",
    },
  ];

  // Dynamic comparison calculations (never hardcoded fixed percentages)
  const daytimeDirectSolar = Math.min(
    DAILY_HOME_USAGE_KWH * 0.36,
    DAILY_SOLAR_GEN_KWH,
  );
  const surplusSolar = Math.max(0, DAILY_SOLAR_GEN_KWH - daytimeDirectSolar);
  const eveningNeed = Math.max(0, DAILY_HOME_USAGE_KWH - daytimeDirectSolar);

  // Solar Only mode
  const solarOnlyGridImport = eveningNeed;
  const solarOnlyGridReliance = Math.round(
    (solarOnlyGridImport / DAILY_HOME_USAGE_KWH) * 100,
  );
  const solarOnlyDailyBill = Math.max(
    0,
    solarOnlyGridImport * NSW_IMPORT_RATE - surplusSolar * NSW_FIT_RATE,
  );

  // Solar + FoxESS Battery mode
  const usableStoredKwh = Math.min(
    selectedCapacity * 0.9,
    surplusSolar * 0.9,
    eveningNeed,
  );
  const batteryGridImport = Math.max(0, eveningNeed - usableStoredKwh);
  const remainingExport = Math.max(0, surplusSolar - usableStoredKwh / 0.9);
  const batteryGridReliance = Math.round(
    (batteryGridImport / DAILY_HOME_USAGE_KWH) * 100,
  );
  const batteryDailyBill = Math.max(
    0,
    batteryGridImport * NSW_IMPORT_RATE - remainingExport * NSW_FIT_RATE,
  );

  const displayedDailyBill =
    activeMode === "battery" ? batteryDailyBill : solarOnlyDailyBill;
  const displayedGridReliance =
    activeMode === "battery" ? batteryGridReliance : solarOnlyGridReliance;

  return (
    <section
      id="battery"
      className="py-10 bg-slate-50 relative overflow-hidden"
    >
      {/* Inline styles for energy flow stroke-dashoffset animation */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes energyFlow {
          to {
            stroke-dashoffset: -20;
          }
        }
        .animate-flow {
          stroke-dasharray: 6, 4;
          animation: energyFlow 1.2s linear infinite;
        }
      `,
        }}
      />

      {/* Decorative gradients */}
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-[#28A8E4]/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FCC200]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-0 relative z-10">
        <div className="space-y-4 text-center mb-15">
          <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight text-slate-900 tracking-tight">
            Power Your Home with FoxESS. <br /> Day &amp; Night.
          </h2>
           <p className="text-sm text-slate-700 leading-relaxed">
                Discover how FoxESS battery storage can help you use more of
                your generated solar energy, reduce grid dependence and gain
                greater control over your household electricity. Actual backup
                capability and savings depend on the FoxESS configuration and
                installation.
              </p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Visual Showcase with Interactive Hotspots */}
          <div className="lg:col-span-6 flex justify-center">
            <div className="relative w-full max-w-140 aspect-5/5 rounded-3xl overflow-hidden flex items-center justify-center group/panel">
              {/* Transparent-background FoxESS Battery & Inverter Render */}
              <img
                src={foxessBatterySectionImg}
                alt="Genuine FoxESS battery and hybrid inverter installation"
                loading="lazy"
                className="max-h-full object-contain group-hover/panel:scale-[1.02] transition-transform duration-500 drop-shadow-[0_24px_36px_rgba(10,31,68,0.14)]"
              />

              {/* Dynamic Interactive Hotspots */}
              {hotspots.map((spot) => {
                const isHovered = hoveredHotspot === spot.id;
                return (
                  <div
                    key={spot.id}
                    className="absolute"
                    style={{ top: spot.top, left: spot.left }}
                    onMouseEnter={() => setHoveredHotspot(spot.id)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                  >
                    {/* Glowing ring */}
                    <span className="absolute -inset-2 rounded-full bg-[#1B74BB]/30 animate-ping" />

                    {/* Inner interactive button */}
                    <button
                      type="button"
                      onClick={() =>
                        setHoveredHotspot(isHovered ? null : spot.id)
                      }
                      className="relative h-6 w-6 rounded-full bg-linear-to-br from-[#28A8E4] to-[#1B74BB] border-2 border-white flex items-center justify-center text-white text-[10px] font-bold shadow-md cursor-pointer hover:scale-110 transition-transform focus:outline-none"
                      aria-label={`Show info for ${spot.label}`}
                    >
                      0{spot.id}
                    </button>

                    {/* Tooltip Card */}
                    <div
                      className={`absolute bottom-full left-1/2 -translate-x-1/2 mb-3 w-56 bg-slate-900/95 backdrop-blur-md text-white p-3 rounded-2xl shadow-xl transition-all duration-300 z-30 pointer-events-none border border-slate-800 ${
                        isHovered
                          ? "opacity-100 translate-y-0 scale-100"
                          : "opacity-0 translate-y-2 scale-95"
                      }`}
                    >
                      <div className="absolute top-full left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-r border-b border-slate-800 rotate-45 -mt-1.5" />
                      <p className="font-extrabold text-[11px] tracking-wide uppercase text-[#28A8E4]">
                        {spot.label}
                      </p>
                      <p className="text-[10px] text-slate-200 leading-normal mt-0.5">
                        {spot.desc}
                      </p>
                    </div>
                  </div>
                );
              })}

     
            </div>
          </div>

          {/* Right Column: Comparative Metrics & Content */}
          <div className="lg:col-span-6 space-y-6 text-left">
            {/* Interactive Compare Simulator */}
            <div className="space-y-5 bg-white border border-slate-400 rounded-lg p-6 shadow-lg shadow-black">
              <div className="flex items-center justify-between flex-wrap gap-4 pb-4 border-b border-slate-100">
                <h3 className="text-2xl md:text-3xl font-serif font-semibold text-slate-800 tracking-tight">
                  Compare Your Energy System
                </h3>

                {/* Switcher Control */}
                <div className="flex bg-slate-100 p-1 rounded-full border border-slate-200">
                  <button
                    type="button"
                    onClick={() => setActiveMode("grid")}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] font-extrabold transition-all cursor-pointer uppercase tracking-wider ${
                      activeMode === "grid"
                        ? "bg-[#1B74BB] text-white shadow-sm"
                        : "text-slate-900 hover:text-slate-800"
                    }`}
                  >
                    SOLAR ONLY
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveMode("battery")}
                    className={`px-3.5 py-1.5 rounded-full text-[10px] font-extrabold transition-all cursor-pointer uppercase tracking-wider ${
                      activeMode === "battery"
                        ? "bg-[#1B74BB] text-white shadow-sm"
                        : "text-slate-900 hover:text-slate-800"
                    }`}
                  >
                    SOLAR + FOXESS BATTERY
                  </button>
                </div>
              </div>

              {/* Capacity Selector when FoxESS Battery is active */}
              {activeMode === "battery" && (
                <div className="flex items-center justify-between flex-wrap gap-2 text-xs">
                  <span className="font-bold text-slate-700">
                    FoxESS Battery Capacity:
                  </span>
                  <div className="flex gap-1.5">
                    {[5, 10, 15, 20].map((kwh) => (
                      <button
                        key={kwh}
                        type="button"
                        onClick={() => setSelectedCapacity(kwh)}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-extrabold border transition-colors cursor-pointer ${
                          selectedCapacity === kwh
                            ? "bg-[#1B74BB] text-white border-[#1B74BB]"
                            : "bg-slate-50 text-slate-700 border-slate-200 hover:border-[#1B74BB]"
                        }`}
                      >
                        {kwh} kWh
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Animated Power Flow Diagram */}
              <div className="py-2 bg-slate-50/70 border border-slate-100 rounded-2xl flex items-center justify-center overflow-hidden">
                <svg
                  viewBox="0 0 400 140"
                  className="w-full max-w-sm h-32 text-slate-900 relative z-10"
                >
                  <defs>
                    <linearGradient
                      id="activeGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#28A8E4" />
                      <stop offset="100%" stopColor="#10B981" />
                    </linearGradient>
                    <linearGradient
                      id="gridGrad"
                      x1="0%"
                      y1="0%"
                      x2="100%"
                      y2="100%"
                    >
                      <stop offset="0%" stopColor="#F59E0B" />
                      <stop offset="100%" stopColor="#EF4444" />
                    </linearGradient>
                  </defs>

                  {/* Solar -> FoxESS Battery */}
                  <path
                    d="M 52 45 L 52 85"
                    fill="none"
                    stroke={
                      activeMode === "battery" ? "url(#activeGrad)" : "#E2E8F0"
                    }
                    strokeWidth={activeMode === "battery" ? 3 : 1.5}
                    className={activeMode === "battery" ? "animate-flow" : ""}
                  />

                  {/* Solar -> Home */}
                  <path
                    d="M 65 30 L 185 62"
                    fill="none"
                    stroke="url(#activeGrad)"
                    strokeWidth={2.5}
                    className="animate-flow"
                  />

                  {/* FoxESS Battery -> Home */}
                  <path
                    d="M 65 100 L 185 70"
                    fill="none"
                    stroke={
                      activeMode === "battery" ? "url(#activeGrad)" : "#E2E8F0"
                    }
                    strokeWidth={activeMode === "battery" ? 3 : 1.5}
                    className={activeMode === "battery" ? "animate-flow" : ""}
                  />

                  {/* Grid <-> Home */}
                  <path
                    d="M 330 30 L 215 62"
                    fill="none"
                    stroke={
                      activeMode === "grid" ? "url(#gridGrad)" : "#CBD5E1"
                    }
                    strokeWidth={activeMode === "grid" ? 3 : 1.5}
                    className={activeMode === "grid" ? "animate-flow" : ""}
                  />

                  {/* Solar Panels Node */}
                  <g>
                    <circle
                      cx="52"
                      cy="30"
                      r="18"
                      fill="white"
                      className="stroke-slate-200 shadow-sm"
                      strokeWidth="1"
                    />
                    <foreignObject x="40" y="18" width="24" height="24">
                      <Sun className="w-6 h-6 text-amber-500" />
                    </foreignObject>
                    <text
                      x="52"
                      y="8"
                      textAnchor="middle"
                      className="text-[8px] font-black fill-slate-600 uppercase"
                    >
                      Solar Panels
                    </text>
                  </g>

                  {/* FoxESS Battery Node */}
                  <g>
                    <circle
                      cx="52"
                      cy="100"
                      r="18"
                      fill="white"
                      className="stroke-slate-200 shadow-sm"
                      strokeWidth="1"
                    />
                    <foreignObject x="40" y="88" width="24" height="24">
                      <Zap
                        className={`w-6 h-6 ${activeMode === "battery" ? "text-[#1B74BB]" : "text-slate-300"}`}
                      />
                    </foreignObject>
                    <text
                      x="52"
                      y="130"
                      textAnchor="middle"
                      className="text-[8px] font-black fill-slate-600 uppercase"
                    >
                      FoxESS Battery
                    </text>
                  </g>

                  {/* Grid Node */}
                  <g>
                    <circle
                      cx="342"
                      cy="30"
                      r="18"
                      fill="white"
                      className="stroke-slate-200 shadow-sm"
                      strokeWidth="1"
                    />
                    <foreignObject x="330" y="18" width="24" height="24">
                      <Cpu
                        className={`w-6 h-6 ${activeMode === "grid" ? "text-rose-500" : "text-slate-600"}`}
                      />
                    </foreignObject>
                    <text
                      x="342"
                      y="8"
                      textAnchor="middle"
                      className="text-[8px] font-black fill-slate-600 uppercase"
                    >
                      Grid
                    </text>
                  </g>

                  {/* Home Node */}
                  <g>
                    <circle
                      cx="200"
                      cy="66"
                      r="22"
                      fill="white"
                      className="stroke-slate-200 shadow-sm"
                      strokeWidth="1"
                    />
                    <foreignObject x="187" y="53" width="26" height="26">
                      <Home className="w-6 h-6 text-slate-800" />
                    </foreignObject>
                    <text
                      x="200"
                      y="100"
                      textAnchor="middle"
                      className="text-[8px] font-black fill-slate-800 uppercase"
                    >
                      Your Home
                    </text>
                  </g>
                </svg>
              </div>

              {/* Diagram Legend */}
              <div className="grid grid-cols-2 gap-2 text-[10px] text-slate-600 font-semibold">
                <span>
                  • <strong className="text-slate-800">Solar Panels:</strong>{" "}
                  Generate Clean Energy
                </span>
                <span>
                  • <strong className="text-slate-800">FoxESS Battery:</strong>{" "}
                  Store Excess Solar Energy
                </span>
                <span>
                  • <strong className="text-slate-800">Your Home:</strong> Power
                  Your Household
                </span>
                <span>
                  • <strong className="text-slate-800">Grid:</strong> Import or
                  Export Electricity
                </span>
              </div>

              {/* Dynamic Comparison Metrics */}
              <div className="space-y-4">
                {/* Metric 1: Daily Electricity Bill */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <DollarSign
                        className="w-4 h-4 text-slate-900"
                        aria-hidden="true"
                      />{" "}
                      Daily Electricity Bill
                    </span>
                    <motion.span
                      key={`${activeMode}-${selectedCapacity}-bill`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={
                        activeMode === "battery"
                          ? "text-emerald-600 font-extrabold"
                          : "text-rose-500 font-extrabold"
                      }
                    >
                      Est. ${displayedDailyBill.toFixed(2)} AUD / day
                    </motion.span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.min(100, Math.max(8, Math.round((displayedDailyBill / Math.max(1, solarOnlyDailyBill)) * 100)))}%`,
                        backgroundColor:
                          activeMode === "battery" ? "#10B981" : "#F87171",
                      }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Metric 2: Grid Reliance */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <Zap
                        className="w-4 h-4 text-slate-900"
                        aria-hidden="true"
                      />{" "}
                      Grid Reliance
                    </span>
                    <motion.span
                      key={`${activeMode}-${selectedCapacity}-grid`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={
                        activeMode === "battery"
                          ? "text-emerald-600 font-extrabold"
                          : "text-[#1B74BB] font-extrabold"
                      }
                    >
                      Est. {displayedGridReliance}% grid import
                    </motion.span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{
                        width: `${Math.max(6, displayedGridReliance)}%`,
                        backgroundColor:
                          activeMode === "battery" ? "#10B981" : "#1B74BB",
                      }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Metric 3: Stored Energy */}
                <div className="space-y-1.5">
                  <div className="flex justify-between text-xs font-bold">
                    <span className="text-slate-900 uppercase tracking-wider flex items-center gap-1.5">
                      <BatteryCharging
                        className="w-4 h-4 text-slate-900"
                        aria-hidden="true"
                      />{" "}
                      Stored Energy
                    </span>
                    <motion.span
                      key={`${activeMode}-${selectedCapacity}-stored`}
                      initial={{ opacity: 0, y: -4 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={
                        activeMode === "battery"
                          ? "text-[#1B74BB] font-extrabold"
                          : "text-slate-700 font-extrabold"
                      }
                    >
                      {activeMode === "battery"
                        ? `${selectedCapacity} kWh FoxESS Storage`
                        : "No battery storage"}
                    </motion.span>
                  </div>
                  <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      initial={{ width: 0 }}
                      animate={{
                        width:
                          activeMode === "battery"
                            ? `${Math.min(100, (selectedCapacity / 20) * 100)}%`
                            : "0%",
                        backgroundColor:
                          activeMode === "battery" ? "#1B74BB" : "#CBD5E1",
                      }}
                      transition={{ duration: 0.6, ease: "easeOut" }}
                    />
                  </div>
                </div>

                {/* Metric 4: Backup Protection */}
                <div className="flex items-center justify-between pt-2 border-t border-slate-100 text-xs font-bold gap-2">
                  <span className="text-slate-900 uppercase tracking-wider flex items-center gap-1.5 shrink-0">
                    <ShieldCheck
                      className="w-4 h-4 text-slate-900"
                      aria-hidden="true"
                    />{" "}
                    Backup Protection
                  </span>
                  <span
                    className={
                      activeMode === "battery"
                        ? "text-emerald-700 text-right"
                        : "text-slate-600 text-right"
                    }
                  >
                    {activeMode === "battery"
                      ? "Subject to compatible backup configuration"
                      : "Depends on existing setup"}
                  </span>
                </div>
              </div>
            </div>

            
          </div>
          
        </div>
        {/* Bottom Supporting Text & CTA */}
            <div className="space-y-3 pt-10 text-center">
              <h3 className="text-xl font-bold text-slate-900">
                Make More of Your Solar Energy
              </h3>
             
              <button
                type="button"
                onClick={() =>
                  openQuoteModal(
                    `Battery Section: ${selectedCapacity}kWh FoxESS`,
                  )
                }
                className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#1B74BB] hover:bg-[#155a93] text-white font-extrabold text-xs uppercase tracking-wider shadow-md hover:shadow-lg transition-all cursor-pointer"
              >
                <span>Get Your FoxESS Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
      </div>
    </section>
  );
}
