import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { Link } from 'react-router-dom'
import { CheckCircle2, Phone, Sparkles, ChevronDown, ChevronUp, Calculator, TrendingUp } from 'lucide-react'
import { useQuoteModal } from '../../components/QuoteModal'
import BrandPartnersSection from '../home/BrandPartnersSection'

export default function SolarCostsGuide() {
  const { openQuoteModal } = useQuoteModal()
  const [openFaq, setOpenFaq] = useState<number | null>(0)

  const canonicalUrl = "https://solearthenergy.com.au/solar-system-costs"

  const pricingTiers = [
    {
      size: "6.6kW Solar System",
      panels: "15 x 440W Tier-1 Panels + 5kW Inverter",
      priceRange: "$3,500 – $5,500",
      postRebate: "After Federal STC Incentive",
      savings: "$1,200 – $1,800 / year",
      payback: "2.5 – 3.5 years",
      idealFor: "Small to medium homes with quarterly bills between $400 and $700"
    },
    {
      size: "10.3kW Solar System",
      panels: "23 x 450W Tier-1 Panels + 8kW/10kW Inverter",
      priceRange: "$5,800 – $8,200",
      postRebate: "After Federal STC Incentive",
      savings: "$2,200 – $3,200 / year",
      payback: "2.8 – 3.8 years",
      popular: true,
      idealFor: "Medium to large 4-5 bedroom homes with ducted air conditioning or pool"
    },
    {
      size: "13.2kW Solar System",
      panels: "30 x 440W Panels + 10kW Inverter",
      priceRange: "$7,500 – $10,500",
      postRebate: "After Federal STC Incentive",
      savings: "$3,000 – $4,200 / year",
      payback: "3.0 – 4.0 years",
      idealFor: "High electricity users, 3-phase homes, or those planning EV/battery additions"
    },
    {
      size: "Home Battery Storage Add-On",
      panels: "9.6kWh to 13.5kWh Hybrid Battery (Sungrow / Tesla / Anker)",
      priceRange: "$6,500 – $11,500",
      postRebate: "After NSW PDRS Rebate (Up to $2,400 off)",
      savings: "Additional $1,000 – $1,800 / year",
      payback: "4.5 – 6.0 years",
      idealFor: "Homes wanting 24/7 solar independence, blackout protection & zero peak-rate grid costs"
    }
  ]

  const faqs = [
    {
      q: "How much does a solar system cost in Sydney NSW in 2026?",
      a: "A high-quality, CEC-approved residential solar system in Sydney typically costs between $3,500 for a 6.6kW system and $10,500 for a 13.2kW system, after deducting the Federal STC rebate. Factors like roof type, double-storey access, and inverter brand influence the final investment."
    },
    {
      q: "How does the Federal STC solar rebate reduce the price?",
      a: "The Small-scale Renewable Energy Scheme (SRES) issues Small-scale Technology Certificates (STCs) based on expected clean energy generation. This provides an upfront discount of approximately $2,000 to $4,500 depending on system size. SolEarth Energy applies this discount directly to your quote."
    },
    {
      q: "What is the typical payback period for rooftop solar in Sydney?",
      a: "Thanks to abundant NSW sunshine and high grid retail rates (35c–55c per kWh), a well-designed solar panel system achieves full return on investment in just 2.5 to 4 years. Over a 25-year panel lifespan, a quality system generates tens of thousands of dollars in net savings."
    },
    {
      q: "How much does a solar battery cost with the NSW rebate?",
      a: "With the NSW Peak Demand Reduction Scheme (PDRS) battery incentive of up to $2,400, a premium 10kWh to 13.5kWh battery (such as Sungrow, Tesla Powerwall 3, or Anker SOLIX) costs between $6,500 and $11,500 fully installed."
    },
    {
      q: "What additional installation factors may affect the total price?",
      a: "Standard metro single-storey tile/tin roof installations have no extra fees. Additional considerations include: double-storey scaffolding ($300–$600), terracotta tile care, split orientation arrays, switchboard safety upgrades ($400–$900 if outdated), and long cable runs."
    }
  ]

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Article",
        "headline": "Solar System Costs & Payback Guide Sydney NSW 2026",
        "description": "Comprehensive pricing guide for 6.6kW, 10kW, 13kW solar panels and battery storage in Sydney NSW. ROI, rebates, and payback periods.",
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
        <title>Solar System Costs Sydney NSW 2026 | Pricing, ROI & Payback Guide | SolEarth Energy</title>
        <meta name="description" content="Discover exact solar system costs in Sydney NSW for 6.6kW, 10.3kW, 13.2kW solar panels and home batteries. Learn about STC rebates, payback periods, and annual savings." />
        <meta name="keywords" content="solar system cost Sydney, 6.6kW solar cost NSW, 10kW solar system price, solar battery cost Sydney, solar ROI Sydney, SolEarth Energy pricing" />
        <link rel="canonical" href={canonicalUrl} />
        <meta property="og:title" content="Solar System Costs Sydney NSW 2026: Pricing, ROI & Payback Guide" />
        <meta property="og:description" content="Honest, comprehensive solar and battery cost guide in Sydney NSW. Discover exact pricing after federal and state rebates." />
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
              2026 Pricing & ROI Guide
            </span>

            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black font-serif leading-tight text-white tracking-tight">
              Solar System Costs & ROI Guide: Sydney & NSW
            </h1>

            <p className="text-sm sm:text-base md:text-lg text-slate-200 font-medium leading-relaxed">
              Transparent, upfront guide to solar panel and battery storage costs in NSW. Understand real system pricing, federal and state rebate discounts, and expected payback timelines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 text-xs sm:text-sm font-semibold text-slate-200 border-t border-white/10 pt-6">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Tier-1 Panels with 25–30 Year Warranty</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Federal STC & NSW PDRS Rebates Deducted Upfront</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Fast 2.5 to 3.5 Year Average Solar Payback</span>
              </div>
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4.5 h-4.5 text-[#FCC200] shrink-0" />
                <span>Zero-Deposit Green Finance Plans Available</span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 pt-4">
              <button
                onClick={() => openQuoteModal('Solar System Cost Inquiry')}
                className="flex items-center justify-center gap-2 px-8 py-4 bg-[#FCC200] hover:bg-[#e08600] text-slate-950 font-black text-sm uppercase tracking-wider rounded-xl shadow-lg transition-all cursor-pointer"
              >
                <span>Calculate Your Exact Quote</span>
              </button>
              <a
                href="tel:0435359431"
                className="flex items-center justify-center gap-2.5 px-6 py-4 bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-sm rounded-xl transition-all"
              >
                <Phone className="w-4 h-4 text-[#FCC200]" />
                <span>0435 359 431</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Table Section */}
      <section className="py-16 sm:py-24 bg-slate-50 border-b border-slate-200/70">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center max-w-2xl mx-auto mb-14 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">Price Benchmarks</span>
            <h2 className="text-2xl sm:text-4xl font-serif font-black text-slate-900">
              System Sizes, Prices & Expected Payback
            </h2>
            <p className="text-slate-600 text-sm">
              All prices represent turnkey installations by licensed CEC accredited solar electricians, including full rebate deductions and compliance certification.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {pricingTiers.map((tier, i) => (
              <div
                key={i}
                className={`rounded-3xl p-6 sm:p-8 border bg-white shadow-lg transition-all flex flex-col justify-between ${
                  tier.popular ? 'border-[#FCC200] ring-2 ring-[#FCC200]/30' : 'border-slate-200'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-xl sm:text-2xl font-serif font-black text-slate-900">{tier.size}</h3>
                    {tier.popular && (
                      <span className="px-3 py-1 bg-[#FCC200] text-slate-950 rounded-full text-xs font-black uppercase tracking-wide">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <p className="text-xs text-slate-500 font-semibold">{tier.panels}</p>

                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] font-black uppercase text-slate-400">{tier.postRebate}</p>
                    <p className="text-3xl font-black text-[#1B74BB]">{tier.priceRange}</p>
                  </div>

                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-100">
                      <p className="text-[10px] font-black uppercase text-emerald-700 flex items-center gap-1">
                        <TrendingUp className="w-3 h-3" /> Est. Savings
                      </p>
                      <p className="text-sm font-black text-emerald-800">{tier.savings}</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-xl border border-blue-100">
                      <p className="text-[10px] font-black uppercase text-blue-700 flex items-center gap-1">
                        <Calculator className="w-3 h-3" /> Payback Period
                      </p>
                      <p className="text-sm font-black text-blue-800">{tier.payback}</p>
                    </div>
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed font-normal">
                    <strong className="text-slate-800 font-bold">Best suited for: </strong>{tier.idealFor}
                  </p>
                </div>

                <button
                  onClick={() => openQuoteModal(`Pricing Inquiry: ${tier.size}`)}
                  className="w-full mt-6 py-3.5 bg-slate-900 hover:bg-[#FCC200] hover:text-slate-950 text-white font-bold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer text-center"
                >
                  Request Detailed Price Quote
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing FAQs */}
      <section className="py-16 sm:py-24 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 space-y-3">
            <span className="text-xs font-black uppercase tracking-widest text-[#1B74BB]">Pricing FAQs</span>
            <h2 className="text-2xl sm:text-3xl font-serif font-black text-slate-900">
              Frequently Asked Questions About Solar Costs
            </h2>
            <p className="text-slate-600 text-sm">
              Clear answers to help you budget for your solar and battery investment.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, i) => {
              const isOpen = openFaq === i
              return (
                <div key={i} className="bg-slate-50 rounded-2xl border border-slate-200 overflow-hidden shadow-xs">
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : i)}
                    className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 font-serif font-bold text-slate-900 hover:text-[#1B74BB] transition-colors"
                  >
                    <span className="text-sm sm:text-base">{faq.q}</span>
                    {isOpen ? <ChevronUp className="w-5 h-5 text-[#FCC200] shrink-0" /> : <ChevronDown className="w-5 h-5 text-slate-400 shrink-0" />}
                  </button>
                  {isOpen && (
                    <div className="px-5 sm:px-6 pb-6 text-xs sm:text-sm text-slate-700 leading-relaxed font-normal border-t border-slate-200/50 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              )
            })}
          </div>

          <div className="mt-12 text-center space-y-3">
            <p className="text-xs text-slate-600">Explore our local service areas in The Hills District:</p>
            <div className="flex flex-wrap justify-center gap-3 text-xs font-bold text-[#1B74BB]">
              <Link to="/locations/norwest" className="hover:underline">Norwest</Link>
              <span>•</span>
              <Link to="/locations/castle-hill" className="hover:underline">Castle Hill</Link>
              <span>•</span>
              <Link to="/locations/baulkham-hills" className="hover:underline">Baulkham Hills</Link>
              <span>•</span>
              <Link to="/locations/kellyville" className="hover:underline">Kellyville</Link>
              <span>•</span>
              <Link to="/locations/rouse-hill" className="hover:underline">Rouse Hill</Link>
              <span>•</span>
              <Link to="/locations/hills-district" className="hover:underline">Hills District</Link>
            </div>
          </div>
        </div>
      </section>

      <BrandPartnersSection />
    </div>
  )
}
