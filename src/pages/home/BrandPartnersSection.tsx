import { motion } from 'framer-motion';

// Exclusive Battery Partner
import foxessUnit from '../../assets/FoxESS/2.webp';

// Panels
import panel1 from '../../assets/Panel/1.webp';
import panel2 from '../../assets/Panel/2.webp';
import panel3 from '../../assets/Panel/3.webp';
import panel4 from '../../assets/Panel/4.webp';
import panel5 from '../../assets/Panel/5.webp';

const PANEL_LOGOS = [panel1, panel2, panel3, panel4, panel5];

export default function BrandPartnersSection() {
  return (
    <section className="bg-white py-10 md:py-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* ── TOP TITLE BLOCK ─────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <p className="text-xs font-black uppercase tracking-[0.35em] text-[#1B74BB] mb-4">
            Exclusive Battery Specialisation
          </p>
          <h2 className="text-3xl sm:text-5xl font-extrabold text-[#022D62] leading-tight">
            Built Around{' '}
            <span className="text-[#1B74BB]">FoxESS Energy Storage</span>
          </h2>
          <p className="text-slate-900 text-sm sm:text-base max-w-2xl mx-auto mt-5 leading-relaxed">
            Solearth Energy focuses exclusively on FoxESS battery and hybrid inverter installations,
            integrating seamlessly with CEC-approved solar panels across Sydney and New South Wales.
          </p>

          {/* Decorative divider */}
          <div className="flex items-center justify-center gap-3 mt-8">
            <div className="h-px w-16 bg-linear-to-r from-transparent to-[#1B74BB]" />
            <div className="h-2 w-2 rounded-full bg-[#1B74BB]" />
            <div className="h-px w-32 bg-[#1B74BB]/30" />
            <div className="h-2 w-2 rounded-full bg-[#FCC200]" />
            <div className="h-px w-16 bg-linear-to-l from-transparent to-[#FCC200]" />
          </div>
        </motion.div>

        {/* ── BOTTOM LOGOS BLOCK ──────────────────────────────── */}
        <div className="space-y-8 md:space-y-12">
          {/* Exclusive FoxESS Battery & Hybrid Inverter Spotlight */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-[#1B74BB]/40 bg-[#1B74BB]/10 text-[#1B74BB]">
                Exclusive Battery Partner
              </span>
              <span className="font-extrabold text-[#022D62] text-sm sm:text-xl">
                FoxESS Battery &amp; Hybrid Inverter Systems
              </span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>

            <div className="rounded-2xl bg-[#0a1f44] text-white p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-6 border border-[#1B74BB]/30 shadow-md">
              <div className="space-y-2 max-w-xl text-center sm:text-left">
                <span className="inline-block text-[11px] font-black uppercase tracking-widest text-[#FCC200]">
                  100% FoxESS Dedicated
                </span>
                <h3 className="text-2xl font-serif font-bold text-white">
                  One Battery Ecosystem. Specialist Mastery.
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Every battery system we install is FoxESS—giving Sydney &amp; NSW homeowners
                  proven product familiarity, clean installation workmanship, and ongoing support.
                </p>
              </div>
              <div className="shrink-0 w-28 h-28 rounded-2xl bg-white/10 border border-white/15 p-3 flex items-center justify-center">
                <img
                  src={foxessUnit}
                  alt="FoxESS residential battery storage unit"
                  loading="lazy"
                  className="max-h-full w-auto object-contain"
                />
              </div>
            </div>
          </motion.div>

          {/* Compatible Premium Solar Panels */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.12 }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full border border-[#D97706]/40 bg-[#D97706]/10 text-[#D97706]">
                Compatible Panels
              </span>
              <span className="font-extrabold text-[#022D62] text-sm sm:text-xl">
                CEC-Approved Solar Panels
              </span>
              <div className="flex-1 h-px bg-slate-100" />
            </div>

            <div className="grid grid-cols-3 sm:grid-cols-5 gap-4">
              {PANEL_LOGOS.map((logo, idx) => (
                <motion.div
                  key={idx}
                  whileHover={{ y: -5, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center justify-center h-20 sm:h-28 rounded-2xl bg-slate-50 border border-slate-100 hover:border-slate-200 transition-colors"
                >
                  <img
                    src={logo}
                    alt={`CEC-Approved Solar Panel partner logo ${idx + 1}`}
                    loading="lazy"
                    className="max-h-20 w-auto object-contain"
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ── BOTTOM TRUST STRIP ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center justify-between gap-4 mt-6 md:mt-14 pt-8 border-t border-slate-100"
        >
          <p className="text-xs text-slate-800 font-medium text-center sm:text-left">
            All brands are CEC accredited &amp; certified for Australian residential and commercial installations.
          </p>
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-100 text-emerald-700 text-[11px] font-black px-4 py-2 rounded-full whitespace-nowrap uppercase tracking-wider">
            <span className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            Australian Standards Compliant
          </div>
        </motion.div>

      </div>
    </section>
  );
}