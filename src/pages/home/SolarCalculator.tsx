import { useState } from "react";
import { motion } from "framer-motion";
import {
  Sun,
  CloudSun,
  Cloud,
  BatteryCharging,
  DollarSign,
  Percent,
  Clock,
  ArrowRight,
  MapPin,
  CheckCircle2,
} from "lucide-react";
import Counter from "../../components/Counter";
import { useQuoteModal } from "../../components/QuoteModal";
import foxessPreviewImg from "../../assets/FoxESS/showcase-batteries.webp";

const NSW_RATE = 0.35; // Average NSW retail import tariff ($/kWh AUD)
const NSW_FIT = 0.06; // Average NSW solar feed-in tariff ($/kWh AUD)
const BATTERY_EFFICIENCY = 0.9; // 90% LiFePO4 round-trip efficiency

const formatAUD = (amount: number) =>
  new Intl.NumberFormat("en-AU", {
    style: "currency",
    currency: "AUD",
    maximumFractionDigits: 0,
  }).format(amount);

export default function SolarCalculator() {
  const [monthlyBill, setMonthlyBill] = useState<number>(350);
  const [hasExistingSolar, setHasExistingSolar] = useState<boolean>(true);
  const [batteryCapacity, setBatteryCapacity] = useState<number>(10);
  const [sunlightLevel, setSunlightLevel] = useState<
    "low" | "moderate" | "high"
  >("high");
  const { openQuoteModal } = useQuoteModal();

  const sunHoursMap: Record<"low" | "moderate" | "high", number> = {
    low: 3.2,
    moderate: 4.5,
    high: 5.8,
  };
  const sunHours = sunHoursMap[sunlightLevel];

  // Household consumption derived from NSW monthly bill
  const safeMonthlyBill = Math.max(100, monthlyBill || 100);
  const dailyUsageKwh = safeMonthlyBill / (NSW_RATE * 30.4);

  // Solar generation model (existing solar vs new FoxESS solar + battery system)
  const arraySizeKw = hasExistingSolar
    ? Math.min(
        13.2,
        Math.max(5.0, parseFloat(((dailyUsageKwh * 1.15) / 4.2).toFixed(1))),
      )
    : Math.min(
        13.2,
        Math.max(
          6.6,
          parseFloat(((dailyUsageKwh * 1.25) / sunHours).toFixed(1)),
        ),
      );

  const dailySolarGenKwh = arraySizeKw * sunHours * 0.82;

  // Energy flow & FoxESS battery cycling model
  const directDaytimeSelfUse = Math.min(dailyUsageKwh * 0.36, dailySolarGenKwh);
  const surplusSolarForBattery = Math.max(
    0,
    dailySolarGenKwh - directDaytimeSelfUse,
  );
  const eveningDemandKwh = Math.max(0, dailyUsageKwh - directDaytimeSelfUse);
  const usableBatteryCycleKwh = Math.min(
    batteryCapacity * BATTERY_EFFICIENCY,
    surplusSolarForBattery * BATTERY_EFFICIENCY,
    eveningDemandKwh,
  );

  // If upgrading existing solar, battery unlocks incremental savings on top of existing solar
  // (storing surplus that would otherwise export at NSW_FIT and displacing NSW_RATE imports).
  // If new installation, savings include both direct solar self-use + battery discharge + export.
  const dailySavings = hasExistingSolar
    ? usableBatteryCycleKwh * (NSW_RATE - NSW_FIT) +
      directDaytimeSelfUse * NSW_RATE * 0.25
    : directDaytimeSelfUse * NSW_RATE +
      usableBatteryCycleKwh * NSW_RATE +
      Math.max(
        0,
        surplusSolarForBattery - usableBatteryCycleKwh / BATTERY_EFFICIENCY,
      ) *
        NSW_FIT;

  const annualSavings = Math.max(
    450,
    Math.round(Math.min(safeMonthlyBill * 12 * 0.92, dailySavings * 365)),
  );
  const reductionPercent = Math.min(
    92,
    Math.max(12, Math.round((annualSavings / (safeMonthlyBill * 12)) * 100)),
  );

  // Estimated investment & payback period (after NSW PDRS & STC incentives where applicable)
  const batterySystemCost = batteryCapacity * 900 + 2200;
  const solarAdditionCost = hasExistingSolar ? 0 : arraySizeKw * 950;
  const nswBatteryRebate = Math.min(2400, Math.round(batteryCapacity * 140));
  const stcRebate = hasExistingSolar ? 0 : Math.round(arraySizeKw * 380);
  const netInvestment = Math.max(
    3500,
    batterySystemCost + solarAdditionCost - nswBatteryRebate - stcRebate,
  );
  const paybackYears = parseFloat((netInvestment / annualSavings).toFixed(1));

  // Recommended FoxESS configuration label
  const recommendedModel =
    batteryCapacity <= 10
      ? `FoxESS EP5 / EQ4800 (${batteryCapacity} kWh)`
      : batteryCapacity <= 20
        ? `FoxESS EP11 / EQ4800 (${batteryCapacity} kWh)`
        : `FoxESS EQ4800 Multi-Stack (${batteryCapacity} kWh)`;

  const recommendedInverter = hasExistingSolar
    ? "FoxESS Hybrid / AC Retrofit Setup"
    : `FoxESS Hybrid Inverter + ${arraySizeKw} kW Solar`;

  // SVG Circular progress details
  const radius = 75;
  const strokeWidth = 10;
  const normalizedRadius = radius - strokeWidth * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const strokeDashoffset =
    circumference - (reductionPercent / 100) * circumference;

  return (
    <section
      id="calculator"
      aria-label="FoxESS Battery Savings Calculator"
      className="md:py-24 py-10 bg-slate-50 relative overflow-hidden"
    >
      {/* Inline styles for subtle background glow rotation */}
      <style
        dangerouslySetInnerHTML={{
          __html: `
        @keyframes radialSpin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .glowing-bg-circle {
          animation: radialSpin 20s linear infinite;
        }
      `,
        }}
      />

      {/* Decorative ambient background glows */}
      <div className="absolute top-1/4 left-1/4 w-150 h-150 bg-[#28A8E4]/5 rounded-full blur-3xl pointer-events-none -translate-y-1/2 glowing-bg-circle" />
      <div className="absolute bottom-1/4 right-1/4 w-125 h-125 bg-[#FCC200]/5 rounded-full blur-3xl pointer-events-none glowing-bg-circle" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* 1. Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <div className="flex items-center justify-center space-x-2.5">
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
            <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">
              SMART ENERGY CALCULATOR
            </span>
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
          </div>
          <h2 className="text-3xl md:text-5xl font-serif font-bold leading-tight text-slate-900 tracking-tight">
            Calculate Your FoxESS Battery Savings
          </h2>
          <p className="text-sm md:text-base leading-relaxed text-slate-900">
            Discover how a FoxESS battery system could help reduce your
            electricity bills. Enter your household energy details to estimate
            potential savings, battery requirements and investment payback.
          </p>
        </div>

        {/* Outer grid with entry animation */}
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* 2. Left Column: User Input Fields */}
          <div className="lg:col-span-6 space-y-8">
            {/* 01. Your Location */}
            <div className="space-y-3 text-left">
              <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block">
                01. Your Location
              </label>
              <div className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl bg-[#1B74BB] text-white text-xs font-extrabold shadow-md">
                <MapPin className="w-4 h-4 text-[#FCC200]" aria-hidden="true" />
                <span>NSW – New South Wales</span>
              </div>
              <span className="text-[11px] text-slate-700 font-semibold block">
                Calculations calibrated for Sydney &amp; NSW rates (
                {Math.round(NSW_RATE * 100)}¢/kWh import &amp;{" "}
                {Math.round(NSW_FIT * 100)}¢/kWh feed-in)
              </span>
            </div>

            {/* 02. Average Monthly Electricity Bill */}
            <div className="space-y-4 text-left">
              <div className="flex justify-between items-center gap-4">
                <div>
                  <label
                    htmlFor="monthly-bill-input"
                    className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block"
                  >
                    02. Average Monthly Electricity Bill
                  </label>
                  <span className="text-xs text-slate-700 font-semibold block mt-0.5">
                    Enter your average monthly electricity expenses
                  </span>
                </div>

                <div className="relative flex items-center shrink-0">
                  <span className="absolute left-3 text-slate-900 font-bold text-base">
                    $
                  </span>
                  <input
                    id="monthly-bill-input"
                    type="number"
                    min="100"
                    max="3000"
                    value={monthlyBill || ""}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setMonthlyBill(isNaN(val) ? 0 : val);
                    }}
                    className="w-28 pl-7 pr-3 py-2 bg-white border border-slate-300 focus:border-[#1B74BB] focus:ring-1 focus:ring-[#1B74BB] rounded-xl text-base font-black text-slate-900 outline-none text-right shadow-xs"
                    placeholder="350"
                  />
                  <span className="ml-2 text-xs font-extrabold text-slate-800">
                    AUD
                  </span>
                </div>
              </div>

              <div className="relative pt-1">
                <input
                  type="range"
                  aria-label="Average monthly electricity bill slider"
                  min="100"
                  max="1200"
                  step="50"
                  value={Math.min(1200, Math.max(100, monthlyBill || 350))}
                  onChange={(e) => setMonthlyBill(parseInt(e.target.value, 10))}
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#1B74BB]"
                  style={{
                    background: `linear-gradient(to right, #1B74BB 0%, #1B74BB ${((Math.min(1200, Math.max(100, monthlyBill || 350)) - 100) / 1100) * 100}%, #e2e8f0 ${((Math.min(1200, Math.max(100, monthlyBill || 350)) - 100) / 1100) * 100}%, #e2e8f0 100%)`,
                  }}
                />
                <div className="flex justify-between text-[10px] text-slate-900 font-extrabold pt-2">
                  <span>$100</span>
                  <span>$650</span>
                  <span>$1,200+</span>
                </div>
              </div>
            </div>

            {/* 03. Existing Solar System */}
            <div className="space-y-3 text-left">
              <div>
                <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block">
                  03. Existing Solar System
                </label>
                <span className="text-xs text-slate-700 font-semibold block mt-0.5">
                  Do you currently have solar panels installed?
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { value: true, label: "Yes", sub: "Adding a FoxESS battery" },
                  {
                    value: false,
                    label: "No",
                    sub: "New solar + FoxESS battery",
                  },
                ].map((opt) => {
                  const active = hasExistingSolar === opt.value;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setHasExistingSolar(opt.value)}
                      className={`flex items-center justify-between p-3.5 rounded-2xl border transition-all cursor-pointer text-left ${
                        active
                          ? "border-[#1B74BB] bg-[#1B74BB]/5 text-[#1B74BB] shadow-sm"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      <div>
                        <span className="text-sm font-extrabold block">
                          {opt.label}
                        </span>
                        <span className="text-[10px] font-semibold text-slate-600 block">
                          {opt.sub}
                        </span>
                      </div>
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 ${active ? "text-[#1B74BB]" : "text-slate-300"}`}
                        aria-hidden="true"
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 04. Required Battery Capacity */}
            <div className="space-y-4 text-left">
              <div className="flex justify-between items-center gap-4">
                <div>
                  <label
                    htmlFor="battery-capacity-input"
                    className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block"
                  >
                    04. Required Battery Capacity
                  </label>
                  <span className="text-xs text-slate-700 font-semibold block mt-0.5">
                    Choose your preferred FoxESS battery storage capacity
                  </span>
                </div>

                <div className="relative flex items-center shrink-0">
                  <input
                    id="battery-capacity-input"
                    type="number"
                    min="5"
                    max="30"
                    value={batteryCapacity}
                    onChange={(e) => {
                      const val = parseInt(e.target.value, 10);
                      setBatteryCapacity(
                        isNaN(val) ? 5 : Math.min(30, Math.max(5, val)),
                      );
                    }}
                    className="w-20 px-3 py-2 bg-white border border-slate-300 focus:border-[#1B74BB] focus:ring-1 focus:ring-[#1B74BB] rounded-xl text-base font-black text-slate-900 outline-none text-right shadow-xs"
                  />
                  <span className="ml-2 text-xs font-extrabold text-slate-900">
                    kWh
                  </span>
                </div>
              </div>

              <div className="relative pt-1">
                <input
                  type="range"
                  aria-label="Required FoxESS battery capacity slider"
                  min="5"
                  max="30"
                  step="5"
                  value={batteryCapacity}
                  onChange={(e) =>
                    setBatteryCapacity(parseInt(e.target.value, 10))
                  }
                  className="w-full h-1.5 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-[#28A8E4]"
                  style={{
                    background: `linear-gradient(to right, #28A8E4 0%, #28A8E4 ${((batteryCapacity - 5) / 25) * 100}%, #e2e8f0 ${((batteryCapacity - 5) / 25) * 100}%, #e2e8f0 100%)`,
                  }}
                />
                <div className="flex justify-between text-[10px] text-slate-900 font-extrabold pt-2">
                  <span>5 kWh</span>
                  <span>15 kWh</span>
                  <span>30 kWh (subject to config)</span>
                </div>
              </div>
            </div>

            {/* 05. Sunlight Exposure */}
            <div className="space-y-3 text-left">
              <div>
                <label className="text-xs font-extrabold text-slate-800 uppercase tracking-wider block">
                  05. Sunlight Exposure
                </label>
                <span className="text-xs text-slate-700 font-semibold block mt-0.5">
                  How much sunlight does your property receive?
                </span>
              </div>
              <div className="grid grid-cols-3 gap-3 sm:gap-4">
                {[
                  {
                    key: "low" as const,
                    label: "Low",
                    desc: "Shaded",
                    icon: Cloud,
                  },
                  {
                    key: "moderate" as const,
                    label: "Moderate",
                    desc: "Partial sun",
                    icon: CloudSun,
                  },
                  {
                    key: "high" as const,
                    label: "High",
                    desc: "Full sun",
                    icon: Sun,
                  },
                ].map((option) => {
                  const IconComponent = option.icon;
                  const isSelected = sunlightLevel === option.key;
                  return (
                    <button
                      key={option.key}
                      type="button"
                      onClick={() => setSunlightLevel(option.key)}
                      className={`flex flex-col items-center justify-center p-3.5 sm:p-4 rounded-2xl border transition-all cursor-pointer text-center ${
                        isSelected
                          ? "border-[#1B74BB] bg-[#1B74BB]/5 text-[#1B74BB] shadow-sm scale-[1.02]"
                          : "border-slate-200 bg-white text-slate-800 hover:border-slate-300"
                      }`}
                    >
                      <IconComponent
                        className={`w-6 h-6 mb-1.5 ${isSelected ? "text-[#1B74BB]" : "text-slate-700"}`}
                      />
                      <span className="text-xs font-extrabold block">
                        {option.label}
                      </span>
                      <span className="text-[10px] font-semibold text-slate-600 block mt-0.5">
                        {option.desc}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* 3. Right Column: Calculation Results */}
          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-8 items-start">
            {/* ESTIMATED BILL SAVINGS */}
            <div className="flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <Percent
                  className="w-3.5 h-3.5 text-slate-900"
                  aria-hidden="true"
                />
                ESTIMATED BILL SAVINGS
              </span>
              <div className="relative flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{
                    repeat: Infinity,
                    duration: 10,
                    ease: "linear",
                  }}
                  className="absolute w-[164px] h-[164px] border border-dashed border-[#1B74BB]/20 rounded-full pointer-events-none"
                />
                <svg
                  height={radius * 2}
                  width={radius * 2}
                  className="-rotate-90 relative z-10"
                >
                  <circle
                    stroke="#e2e8f0"
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                  />
                  <motion.circle
                    stroke={reductionPercent > 70 ? "#10B981" : "#1B74BB"}
                    fill="transparent"
                    strokeWidth={strokeWidth}
                    strokeDasharray={circumference}
                    animate={{ strokeDashoffset }}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    r={normalizedRadius}
                    cx={radius}
                    cy={radius}
                    strokeLinecap="round"
                    style={{
                      filter: `drop-shadow(0 0 5px ${reductionPercent > 70 ? "#10B981" : "#1B74BB"}35)`,
                    }}
                  />
                </svg>
                <div className="absolute flex flex-col items-center z-20">
                  <div className="flex items-baseline font-black text-slate-900">
                    <Counter
                      value={reductionPercent}
                      fontSize={30}
                      textColor="#0f172a"
                      fontWeight={900}
                      horizontalPadding={0}
                      gap={1}
                    />
                    <span className="text-sm font-black">%</span>
                  </div>
                  <span className="text-[8px] font-extrabold text-slate-900 uppercase tracking-wider">
                    Reduction
                  </span>
                </div>
              </div>
              <p className="text-xs text-slate-700 font-medium">
                Potential electricity bill reduction
              </p>
            </div>

            {/* PROJECTED ANNUAL SAVINGS */}
            <div className="space-y-3 text-left">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <DollarSign
                  className="w-3.5 h-3.5 text-slate-900"
                  aria-hidden="true"
                />
                PROJECTED ANNUAL SAVINGS
              </span>
              <div className="pt-1">
                <div className="flex items-baseline font-black text-emerald-600 tracking-tight leading-none">
                  <span className="text-3xl mr-0.5 font-black">$</span>
                  <Counter
                    value={annualSavings}
                    fontSize={44}
                    textColor="#059669"
                    fontWeight={900}
                    horizontalPadding={0}
                    gap={1.5}
                  />
                </div>
                <p className="text-[11px] font-bold text-slate-600 uppercase tracking-wider mt-2">
                  Estimated savings per year (AUD)
                </p>
              </div>
              <p className="text-slate-700 text-xs leading-relaxed">
                Current bill: {formatAUD(safeMonthlyBill * 12)}/yr • Est. net
                investment: {formatAUD(netInvestment)} AUD
              </p>
            </div>

            {/* ESTIMATED PAYBACK PERIOD */}
            <div className="space-y-2 text-left pt-6 border-t border-slate-200 sm:col-span-1">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <Clock
                  className="w-3.5 h-3.5 text-slate-900"
                  aria-hidden="true"
                />
                ESTIMATED PAYBACK PERIOD
              </span>
              <div className="pt-1">
                <div className="flex items-baseline font-black text-slate-900 tracking-tight">
                  <Counter
                    value={paybackYears}
                    fontSize={32}
                    textColor="#0f172a"
                    fontWeight={900}
                    horizontalPadding={0}
                    gap={1.5}
                  />
                  <span className="text-sm font-extrabold text-slate-900 ml-1.5">
                    Years
                  </span>
                </div>
              </div>
              <p className="text-slate-700 text-xs leading-relaxed">
                Based on estimated system investment
              </p>
            </div>

            {/* ENERGY STORED */}
            <div className="space-y-2 text-left pt-6 border-t border-slate-200 sm:col-span-1">
              <span className="text-[10px] font-black text-slate-900 uppercase tracking-widest flex items-center gap-1.5">
                <BatteryCharging
                  className="w-3.5 h-3.5 text-[#1B74BB]"
                  aria-hidden="true"
                />
                ENERGY STORED
              </span>
              <div className="pt-1">
                <div className="flex items-baseline font-black text-slate-900 tracking-tight">
                  <Counter
                    value={batteryCapacity}
                    fontSize={32}
                    textColor="#0f172a"
                    fontWeight={900}
                    horizontalPadding={0}
                    gap={1.5}
                  />
                  <span className="text-sm font-extrabold text-slate-900 ml-1.5">
                    kWh
                  </span>
                </div>
              </div>
              <p className="text-slate-700 text-xs leading-relaxed">
                Selected battery capacity
              </p>
            </div>

            {/* RECOMMENDED FOXESS SYSTEM */}
            <div className="sm:col-span-2 pt-6 border-t border-slate-200 bg-white rounded-2xl p-5 border shadow-xs flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={foxessPreviewImg}
                  alt="Recommended FoxESS residential battery and hybrid inverter system"
                  loading="lazy"
                  width={96}
                  height={72}
                  className="w-20 h-16 rounded-xl object-cover border border-slate-200 shrink-0"
                />
                <div className="text-left">
                  <span className="text-[10px] font-black text-[#1B74BB] uppercase tracking-wider block">
                    RECOMMENDED FOXESS SYSTEM
                  </span>
                  <div className="text-sm font-black text-slate-900">
                    FoxESS Battery Solution — {recommendedModel}
                  </div>
                  <div className="text-xs text-slate-600 mt-0.5">
                    {recommendedInverter} • Recommended configuration based on
                    household requirements
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() =>
                  openQuoteModal(
                    `FoxESS Calculator: ${batteryCapacity}kWh (${hasExistingSolar ? "Existing Solar" : "New Solar + Battery"}, $${safeMonthlyBill}/mo NSW)`,
                  )
                }
                className="w-full sm:w-auto shrink-0 inline-flex items-center justify-center gap-2 px-5 py-3 bg-linear-to-r from-[#1B74BB] to-[#28A8E4] text-white font-extrabold text-xs rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer hover:scale-[1.01] border-none"
              >
                <span>Request Your Custom Quote</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {/* Disclaimer */}
            <p className="sm:col-span-2 text-[11px] text-slate-600 leading-relaxed text-left">
              * Estimates are indicative only in AUD for New South Wales
              households. Actual savings, system sizing, and payback periods
              depend on household usage patterns, electricity tariffs, roof
              orientation, shading, and site installation conditions.
            </p>
          </div>
        </motion.div>

        {/* 4. Final CTA Banner */}
        <div className="mt-14 bg-[#0a1f44] text-white rounded-2xl p-7 sm:p-10 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-xl">
          <div className="space-y-2 max-w-2xl text-left">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white">
              Ready to Discover Your FoxESS Savings?
            </h3>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Get a personalised FoxESS battery recommendation from our
              installation specialists. Let&apos;s find the right energy storage
              solution for your home.
            </p>
          </div>
          <button
            type="button"
            onClick={() =>
              openQuoteModal(
                `FoxESS Savings CTA: ${batteryCapacity}kWh (${hasExistingSolar ? "Existing Solar" : "New Solar + Battery"})`,
              )
            }
            className="shrink-0 inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#FCC200] hover:bg-[#e5b000] text-[#0a1f44] font-extrabold text-sm transition-all shadow-lg cursor-pointer"
          >
            Get My Custom FoxESS Quote
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  );
}
