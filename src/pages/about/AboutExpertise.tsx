import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Check, X, ArrowRight } from 'lucide-react'
import SplitText from '../../components/SplitText'
import { useQuoteModal } from '../../components/QuoteModal'
import foxessCompleteImg from '../../assets/FoxESS/showcase-complete.webp'
import foxessBatteriesImg from '../../assets/FoxESS/showcase-batteries.webp'
import phase4Img from '../../assets/FoxESS/phase-04-commissioning.webp'

export default function AboutExpertise() {
  const { openQuoteModal } = useQuoteModal()
  const [selectedSolution, setSelectedSolution] = useState<number | null>(null)

  // Disable background body scroll when the modal is active
  useEffect(() => {
    if (selectedSolution !== null) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      document.body.style.overflow = ''
    }
  }, [selectedSolution])

  const solutions = [
    {
      id: 1,
      title: 'FoxESS Hybrid Battery Installations',
      shortDesc: 'Complete FoxESS EQ4800, Mira HV26, and EP11 battery installations paired with FoxESS hybrid inverters for Sydney & NSW homes.',
      detailedDesc: 'Our core speciality is designing and installing complete FoxESS battery and hybrid inverter systems tailored to your household energy profile. From modular high-voltage stacks to slimline wall-mounted units, every system is engineered for neat positioning, compliant cabling, and dependable day-and-night performance.',
      tagline: '100% FoxESS battery & hybrid inverter installations.',
      img: foxessCompleteImg,
      tag: 'FoxESS Hybrid',
      color: 'bg-emerald-500 border-emerald-100 text-emerald-600',
      features: [
        'FoxESS EQ4800, Mira HV26, ECS4300H, and EP11 modular battery configurations',
        'Matched FoxESS H1, H3, and KH series single-phase and three-phase hybrid inverters',
        'FoxCloud Smart Monitoring App setup for real-time solar and battery tracking',
        'Backup circuit configuration for essential household appliances during outages',
        'Clean, compliant installation by CEC-accredited technicians across Sydney & NSW',
        'Tailored kWh battery sizing based on your actual electricity bills and usage'
      ]
    },
    {
      id: 2,
      title: 'Existing Solar Battery Retrofits',
      shortDesc: 'Add genuine FoxESS battery storage to your existing rooftop solar system with full inverter and switchboard compatibility checks.',
      detailedDesc: 'Already have rooftop solar panels? We evaluate your existing solar array, inverter setup, and switchboard capacity to integrate FoxESS battery storage cleanly. Our team handles battery sizing, AC-coupled or hybrid upgrades, and full commissioning so you capture surplus daytime solar for evening use.',
      tagline: 'Seamless FoxESS storage upgrades for existing solar homes.',
      img: foxessBatteriesImg,
      tag: 'Battery Retrofit',
      color: 'bg-amber-500 border-amber-100 text-amber-600',
      features: [
        'Full assessment of your existing rooftop solar panels and inverter compatibility',
        'Custom FoxESS battery sizing to maximise evening self-consumption',
        'Single-phase and three-phase switchboard integration and export management',
        'Neat surface-mounted conduit routing and compliant isolator placement',
        'Time-of-use tariff optimisation to reduce peak evening grid imports',
        'Clear system documentation and homeowner handover'
      ]
    },
    {
      id: 3,
      title: 'Commissioning & Ongoing FoxESS Support',
      shortDesc: 'Full safety testing, FoxCloud app walkthroughs, and local Sydney & NSW support long after your FoxESS installation is complete.',
      detailedDesc: 'Our relationship does not end when the tools are packed away. Every FoxESS installation includes thorough commissioning, safety verification, and a step-by-step walkthrough of how your battery operates—backed by a local FoxESS specialist team you can actually speak to whenever you need assistance.',
      tagline: 'Specialist support before, during, and beyond installation.',
      img: phase4Img,
      tag: 'Support Beyond Install',
      color: 'bg-[#2AA9E4] border-sky-100 text-sky-600',
      features: [
        'Comprehensive pre-handover electrical safety and functional testing',
        'Guided FoxCloud app onboarding and battery mode configuration',
        'Direct access to local FoxESS specialists rather than generic call centres',
        'Firmware verification and system health checks during commissioning',
        'Clear guidance on backup operation, tariffs, and seasonal performance',
        'Ongoing Sydney & New South Wales support whenever you have questions'
      ]
    }
  ]

  return (
    <section className="py-12 md:py-20 bg-white relative overflow-hidden">
      {/* Decorative background glow elements */}
      <div className="absolute top-1/4 right-0 w-160 h-160 rounded-full bg-[#2AA9E4]/3 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 left-0 w-160 h-160 rounded-full bg-[#FCC200]/3 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex justify-center mb-4">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-block text-[#2AA9E4] text-xs font-bold tracking-widest uppercase px-5 py-2 bg-[#2AA9E4]/10 border border-[#2AA9E4]/20 rounded-full"
          >
            FoxESS Expertise
          </motion.div>
        </div>

        <div className="text-center max-w-3xl mx-auto mb-10">

          <SplitText
            text="FoxESS Storage Solutions Built for Performance "
            tag="h2"
            className="text-2xl sm:text-3xl md:text-5xl font-serif font-bold text-[#0a1f44] mb-4 tracking-tight leading-tight"
            delay={50}
            duration={0.8}
            ease="power3.out"
            splitType="chars"
            from={{ opacity: 0, y: 25 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-80px"
            textAlign="center"
          />

          <SplitText
            text="Tailored FoxESS battery and hybrid inverter installations across Sydney and New South Wales. "
            tag="p"
            className="text-xs sm:text-sm md:text-base leading-relaxed text-gray-950 max-w-2xl mx-auto"
            delay={25}
            duration={0.8}
            ease="power2.out"
            splitType="words"
            from={{ opacity: 0, y: 15 }}
            to={{ opacity: 1, y: 0 }}
            threshold={0.1}
            rootMargin="-80px"
            textAlign="center"
          />
        </div>

        {/* 3-Column Card Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
          {solutions.map((solution, i) => (
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              key={solution.id}
              className="bg-white border-2 border-slate-300 rounded-lg shadow-lg  shadow-black   hover:shadow-xl hover:-translate-y-2 hover:border-[#2AA9E4]/30 transition-all duration-500 flex flex-col justify-between overflow-hidden group"
            >
              {/* Image Block */}
              <div className="relative h-48 sm:h-56 lg:h-64 overflow-hidden shrink-0">
                <img
                  src={solution.img}
                  alt={solution.title}
                  className="w-full h-full object-cover transform scale-100 group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/30 to-transparent opacity-80" />

                {/* Category Pill Tag */}
                <div className="absolute top-4 left-4 px-3 py-1 bg-white/95 backdrop-blur-xs border border-slate-100 rounded-full text-[10px] font-bold text-slate-800 tracking-wider flex items-center gap-1.5 uppercase shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {solution.tag}
                </div>
              </div>

              {/* Text Block */}
              <div className="p-5 sm:p-8 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a1f44] mb-3 group-hover:text-[#2AA9E4] transition-colors duration-300 lg:min-h-[90px] flex items-start">
                    {solution.title}
                  </h3>
                  <p className="text-gray-800 text-[13px] sm:text-[14px] leading-relaxed mb-6 lg:min-h-[115px]">
                    {solution.shortDesc}
                  </p>
                </div>

                {/* Read More Action Button */}
                <button
                  onClick={() => setSelectedSolution(i)}
                  className="inline-flex items-center gap-2 text-[#2AA9E4] hover:text-[#1d6fb8] font-bold text-xs sm:text-sm tracking-wider transition-colors duration-300 group/btn self-start cursor-pointer"
                >
                  <span>Read More</span>
                  <ArrowRight className="w-4 h-4 transform group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal Popup for Solution Details */}
      <AnimatePresence>
        {selectedSolution !== null && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark Backdrop Overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedSolution(null)}
              className="absolute inset-0 bg-slate-950/70 backdrop-blur-sm"
            />

            {/* Modal Dialog Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative bg-white border border-slate-100 max-w-4xl w-full rounded-2xl shadow-2xl overflow-hidden flex flex-col md:flex-row h-[85vh] max-h-[620px] md:h-[550px] z-10"
            >
              {/* Floating Close Button in Top-Right */}
              <button
                onClick={() => setSelectedSolution(null)}
                className="absolute top-4 right-4 z-30 p-2 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 shadow-md hover:bg-slate-50 hover:text-red-500 hover:rotate-90 transition-all duration-300 cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Left Column: Image Area (Desktop) */}
              <div className="md:w-5/12 h-36 sm:h-48 md:h-full relative overflow-hidden shrink-0">
                <img
                  src={solutions[selectedSolution].img}
                  alt={solutions[selectedSolution].title}
                  className="absolute inset-0 w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-slate-950/20 to-transparent" />

                {/* Category Pill Tag inside Modal */}
                <div className="absolute top-4 left-4 px-4 py-1 bg-white/95 border border-slate-100 rounded-full text-[10px] font-bold text-slate-800 tracking-wider flex items-center gap-1.5 uppercase shadow-sm">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  {solutions[selectedSolution].tag}
                </div>
              </div>

              {/* Right Column: Detailed Text Content Area */}
              <div className="md:w-7/12 flex flex-col h-full overflow-hidden">
                {/* Scrollable Body Content */}
                <div className="flex-1 overflow-y-auto p-5 sm:p-8 space-y-5">
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-[#2AA9E4]">
                      Solution Profile
                    </span>
                  </div>

                  <h3 className="text-xl sm:text-2xl font-extrabold text-[#0a1f44] leading-tight pr-6">
                    {solutions[selectedSolution].title}
                  </h3>

                  <p className="text-xs sm:text-sm font-semibold text-slate-800 italic leading-normal border-l-2 border-[#2AA9E4] pl-3">
                    "{solutions[selectedSolution].tagline}"
                  </p>

                  <p className="text-gray-600 text-xs sm:text-sm leading-relaxed">
                    {solutions[selectedSolution].detailedDesc}
                  </p>

                  {/* Bullet Spec Highlights */}
                  <div>
                    <h4 className="text-xs font-bold uppercase tracking-wider text-[#0a1f44] mb-3">
                      Technical Deliverables
                    </h4>
                    <ul className="space-y-3">
                      {solutions[selectedSolution].features.map((feature, idx) => (
                        <li key={idx} className="flex items-start">
                          <div className="shrink-0 w-4.5 h-4.5 rounded bg-[#0a1f44] text-white flex items-center justify-center mr-2.5 mt-0.5 shadow-sm">
                            <Check className="w-3.5 h-3.5 stroke-3" />
                          </div>
                          <span className="text-slate-700 text-xs sm:text-sm leading-normal">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Sticky/Fixed Footer Action Button Area */}
                <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-100 shrink-0">
                  <button
                    onClick={() => {
                      setSelectedSolution(null)
                      openQuoteModal(`Solution: ${solutions[selectedSolution].title}`)
                    }}
                    className="w-full py-3.5 px-6 rounded-xl text-center text-xs sm:text-sm font-extrabold text-white bg-[#0a1f44] hover:bg-[#2AA9E4] transition-colors duration-300 shadow-md flex items-center justify-center gap-2 cursor-pointer border-none"
                  >
                    <span>Request Free Consultation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

