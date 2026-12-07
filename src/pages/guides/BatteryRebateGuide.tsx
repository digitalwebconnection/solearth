import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { CheckCircle2, Phone, Sparkles, ChevronDown, ChevronUp, DollarSign, BatteryCharging, Zap, ShieldCheck } from 'lucide-react'
import { useQuoteModal } from '../../components/QuoteModal'
import BrandPartnersSection from '../home/BrandPartnersSection'

export default function BatteryRebateGuide() {
  const { openQuoteModal } = useQuoteModal()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const canonicalUrl = "https://solearthenergy.com.au/nsw-battery-rebate"

  const faqs = [
    {
      q: "What is the NSW Battery Rebate (Peak Demand Reduction Scheme)?",
      a: "The NSW Peak Demand Reduction Scheme (PDRS) is an official NSW Government incentive designed to help homeowners and small businesses install home battery storage. It encourages storing excess daytime solar energy to reduce strain on the electricity grid during evening peak hours (5 PM to 10 PM)."
    },
    {
      q: "How much is the NSW battery rebate in 2026?",
      a: "The rebate provides between $1,600 and $2,400 off the upfront cost of an approved battery installation, depending on the usable capacity of the battery (typically calculated at $160 to $240 per usable kilowatt-hour). An additional $250 to $400 incentive is available if you connect your battery to an approved Virtual Power Plant (VPP)."
    },
    {
      q: "Who is eligible for the NSW battery rebate?",
      a: "To be eligible, your property must be located in New South Wales and connected to the electricity grid (Ausgrid, Endeavour Energy, or Essential Energy). You must have an existing solar panel system or install a new solar panel system alongside the battery, and the installation must be carried out by an accredited provider such as SolEarth Energy."
    },
    {
      q: "Which battery storage brands qualify for the rebate?",
      a: "The rebate applies to Clean Energy Council approved lithium batteries on the PDRS approved list. SolEarth Energy supplies and installs top eligible brands including Sungrow SBR, Tesla Powerwall, Anker SOLIX, FoxESS, Sigenergy, Alpha ESS, SAJ, and Growatt."
    },
    {
      q: "Can I combine the NSW battery rebate with the Federal STC solar rebate?",
      a: "Yes! You can combine the Federal Small-scale Technology Certificate (STC) discount on solar panels with the NSW State Government PDRS battery incentive. Combining both maximizes your savings and significantly reduces initial out-of-pocket expenses."
    },
    {
      q: "Do I need to submit complex paperwork to claim the rebate?",
      a: "No. When you install your battery with SolEarth Energy, we handle all accreditation, compliance certificates, and paperwork. We deduct the entire rebate amount upfront directly from your quote, so you only pay the net discounted price."
    },
    {
      q: "What is the Virtual Power Plant (VPP) incentive?",
      a: "Under the PDRS, you can claim an extra incentive of $250 to $400 if you agree to link your battery to an eligible Virtual Power Plant (VPP). A VPP allows your energy retailer to briefly draw small amounts of power during rare grid emergencies, often paying you premium feed-in tariffs in return."
    },
    {
      q: "How much money can a home battery save each year in NSW?",
      a: "A typical NSW home equipped with a 10kWh to 13.5kWh battery can expect to save between $1,500 and $2,800 annually by eliminating peak evening grid electricity rates (which often exceed 45c to 60c per kWh) and powering nighttime appliances with stored daytime solar."
    }
  ]

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "NSW Battery Rebate 2026: Complete Guide to the Peak Demand Reduction Scheme (PDRS)",
        "description": "Comprehensive guide to claiming up to $2,400 under the NSW Government battery incentive. Eligibility, approved batteries, calculations, and payback.",
        "author": {
          "@type": "Organization",
          "name": "SolEarth Energy",
          "url": "https://solearthenergy.com.au/"
        },
        "publisher": {
          "@type": "Organization",
          "name": "SolEarth Energy",
          "logo": {
            "@type": "ImageObject",
            "url": "https://solearthenergy.com.au/logo.png"
          }
        },
        "mainEntityOfPage": canonicalUrl
      },
      {
        "@type": "FAQPage",
        "mainEntity": faqs.map(f => ({
          "@type": "Question",
          "name": f.q,
          "acceptedAnswer": {
            "@type": "Answer",
            "text": f.a
          }
        }))
      }
    ]
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      <Helmet>
        <title>NSW Battery Rebate 2026 | Save Up to $2,400 on Home Batteries | SolEarth Energy</title>
        <meta name="description" content="Claim up to $2,400 off your home solar battery in NSW under the Peak Demand Reduction Scheme (PDRS). Check eligibility, approved batteries, and upfront discounts with SolEarth Energy." />
        <meta name="keywords" content="NSW battery rebate, peak demand reduction scheme, PDRS battery incentive, solar battery rebate NSW, home battery subsidy Sydney, Tesla Powerwall rebate NSW, Sungrow battery rebate" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="NSW Battery Rebate 2026: Save Up to $2,400 on Home Batteries" />
        <meta property="og:description" content="Complete guide to the NSW Peak Demand Reduction Scheme battery incentive. Upfront discounts applied directly by SolEarth Energy." />
        <meta property="og:url" content={canonicalUrl} />
        <meta property="og:type" content="article" />
        <script type="application/ld+json">{JSON.stringify(schema)}</script>
      </Helmet>

      {/* Hero */}
      <section className="relative bg-[#020813] text-white pt-28 sm:pt-36 pb-20 sm:pb-28 overflow-hidden border-b border-slate-900">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-900/20 via-slate-950 to-slate-950 z-0" />
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-[#1B74BB]/15 blur-[120px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
          <div className="max-w-3xl space-y-6">
            <span className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-[#FCC200]/15 border border-[#FCC200]/30 rounded-full text-[11px] font-black uppercase tracking-widest text-[#FCC200]">
              <Sparkles className="w-3.5 h-3.5" />
              NSW Government Incentive (PDRS)
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-tight text-white tracking-tight">
              NSW Battery Rebate 2026: Save Up to $2,400 on Home Batteries
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium leading-relaxed">
              Cut your battery storage costs significantly with the NSW Peak Demand Reduction Scheme. SolEarth Energy applies the rebate as an upfront discount directly on your quote.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm font-semibold text-slate-200 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>$1,600 to $2,400 Upfront Point-of-Sale Discount</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Bonus $250–$400 for VPP Connection</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Available for New or Existing Solar Systems</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Zero Paperwork Hassle — We Handle All Approvals</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() => openQuoteModal('NSW Battery Rebate Assessment')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FCC200] hover:bg-[#e08600] text-slate-950 font-black text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <span>Check Your Rebate Eligibility</span>
              </button>
              <a
                href="tel:0435359431"
                className="flex items-center justify-center gap-2.5 px-6 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm rounded-xl transition-all"
              >
                <Phone className="w-4 h-4 text-[#FCC200]" />
                <span>Speak with a Battery Engineer</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Rebate Overview & Breakdown */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7 space-y-6">
              <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">Scheme Details</span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif font-black text-slate-900 tracking-tight leading-tight">
                How the NSW Battery Incentive Works
              </h2>
              <div className="space-y-4 text-slate-700 text-sm sm:text-base leading-relaxed font-normal">
                <p>
                  Launched under the NSW Peak Demand Reduction Scheme (PDRS), this initiative provides direct financial incentives to households and commercial properties installing smart solar battery systems.
                </p>
                <p>
                  By storing low-cost daytime solar and discharging during peak evening demand hours (5 PM to 10 PM), your battery helps reduce grid infrastructure strain while slashing your reliance on expensive peak-rate electricity.
                </p>
                <p>
                  The incentive is paid in Peak Reduction Certificates (PRCs), which accredited providers like SolEarth Energy trade on your behalf to reduce your upfront installation invoice immediately.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
                <div className="p-5 bg-white rounded-2xl border border-slate-200 text-center shadow-xs">
                  <BatteryCharging className="w-7 h-7 text-[#1B74BB] mx-auto mb-2" />
                  <p className="text-[10px] font-black uppercase text-slate-400">Battery Subsidy</p>
                  <p className="text-xl font-black text-slate-900">$1,600 – $2,400</p>
                </div>
                <div className="p-5 bg-white rounded-2xl border border-slate-200 text-center shadow-xs">
                  <Zap className="w-7 h-7 text-[#FCC200] mx-auto mb-2" />
                  <p className="text-[10px] font-black uppercase text-slate-400">VPP Bonus</p>
                  <p className="text-xl font-black text-slate-900">+$250 – $400</p>
                </div>
                <div className="p-5 bg-white rounded-2xl border border-slate-200 text-center shadow-xs">
                  <DollarSign className="w-7 h-7 text-emerald-600 mx-auto mb-2" />
                  <p className="text-[10px] font-black uppercase text-slate-400">Annual Bill Savings</p>
                  <p className="text-xl font-black text-emerald-700">$1,500 – $2,800</p>
                </div>
              </div>
            </div>

            {/* Eligibility Card */}
            <div className="lg:col-span-5 bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xl space-y-6">
              <div className="flex items-center gap-2.5">
                <ShieldCheck className="w-6 h-6 text-[#1B74BB]" />
                <h3 className="font-serif font-black text-xl text-slate-900">Eligibility Checklist</h3>
              </div>
              <ul className="space-y-3.5 text-xs sm:text-sm font-semibold text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Property located in NSW and connected to the main electricity grid</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Existing rooftop solar system (min 2kW) or installing new solar alongside battery</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Battery capacity between 2kWh and 28kWh nominal capacity</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Battery hardware approved by Clean Energy Council and PDRS register</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4.5 h-4.5 text-emerald-600 shrink-0 mt-0.5" />
                  <span>Installed by an accredited CEC solar electrician (SolEarth Energy)</span>
                </li>
              </ul>

              <button
                onClick={() => openQuoteModal('NSW Battery Rebate Quote')}
                className="w-full py-4 bg-[#FCC200] hover:bg-[#e08600] text-slate-950 font-black text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center"
              >
                Apply Rebate to My Solar Quote
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Eligible Battery Models */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">Approved Hardware</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
              Popular Approved Battery Systems We Install
            </h2>
            <p className="text-slate-600 text-sm">
              All models eligible for the full NSW PDRS incentive with 10-year manufacturer warranties.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                name: 'Sungrow SBR High Voltage',
                capacity: '9.6kWh – 25.6kWh',
                features: 'Modular expandable design, high round-trip efficiency, seamless backup'
              },
              {
                name: 'Tesla Powerwall 3',
                capacity: '13.5kWh usable',
                features: 'Integrated solar inverter, 11.5kW continuous backup power, storm watch'
              },
              {
                name: 'Anker SOLIX X1 Hybrid',
                capacity: '5kWh – 30kWh modular',
                features: 'Extreme climate durability (-20°C to 55°C), 0ms UPS microgrid switch'
              },
              {
                name: 'FoxESS Energy Cube',
                capacity: '10.36kWh – 20.72kWh',
                features: 'High voltage lithium LFP cells, plug-and-play expansion, budget-friendly'
              }
            ].map((b, i) => (
              <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-200 hover:border-[#1B74BB] transition-colors space-y-3">
                <span className="text-[10px] font-black uppercase tracking-wider text-[#1B74BB] bg-blue-50 px-2 py-0.5 rounded-sm">
                  Eligible for NSW Rebate
                </span>
                <h3 className="font-serif font-black text-lg text-slate-900">{b.name}</h3>
                <p className="text-xs font-bold text-[#FCC200] bg-slate-900 px-2.5 py-1 rounded-md inline-block">
                  Capacity: {b.capacity}
                </p>
                <p className="text-xs text-slate-600 leading-relaxed">{b.features}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete FAQs */}
      <section className="py-16 sm:py-24 bg-slate-50 border-t border-slate-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">Comprehensive FAQ</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
              NSW Battery Rebate: Common Questions Answered
            </h2>
            <p className="text-slate-600 text-sm">
              Everything you need to know before installing battery storage in Sydney & NSW.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className="bg-white rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-serif font-bold text-slate-900 hover:text-[#1B74BB] transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#FCC200] shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal border-t border-slate-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-12 text-center space-y-3">
            <p className="text-xs text-slate-600">
              Looking for local suburb installation details?
            </p>
            <div className="flex flex-wrap justify-center gap-3 text-xs font-bold text-[#1B74BB]">
              <Link to="/locations/norwest" className="hover:underline">Norwest Solar Battery</Link>
              <span>•</span>
              <Link to="/locations/castle-hill" className="hover:underline">Castle Hill Battery Storage</Link>
              <span>•</span>
              <Link to="/locations/baulkham-hills" className="hover:underline">Baulkham Hills Solar</Link>
              <span>•</span>
              <Link to="/locations/kellyville" className="hover:underline">Kellyville Solar & Battery</Link>
              <span>•</span>
              <Link to="/locations/hills-district" className="hover:underline">Hills District Installers</Link>
            </div>
          </div>
        </div>
      </section>

      <BrandPartnersSection />
    </div>
  )
}

