import { useState, useEffect } from 'react'
import { X, Sparkles, MapPin, ShieldCheck, Info } from 'lucide-react' 
import img1 from '../../assets/project image/1.jpeg'
import img2 from '../../assets/project image/2.jpeg'
import img3 from '../../assets/project image/3.jpeg'
import img4 from '../../assets/project image/5.jpeg'
import img5 from '../../assets/project image/6.jpeg'
import img6 from '../../assets/project image/7.jpeg'
import img7 from '../../assets/project image/8.jpeg'

// Gallary video   
import vid10 from '../../assets/project image/10.mp4'
import vid11 from '../../assets/project image/11.mp4'
import vid12 from '../../assets/project image/12.mp4'
import vid4 from '../../assets/project image/4.mp4'
import vid8 from '../../assets/project image/8.mp4'
import vid9 from '../../assets/project image/9.mp4'

const videos = [
  {
    id: 1,
    title: 'Off-Grid Farmstead Inverter Commissioning',
    desc: 'Setting up the 20kVA Selectronic SP PRO interactive inverter for 100% off-grid reliability.',
    src: vid10,
    category: 'Off-Grid',
  },
  {
    id: 2,
    title: 'Premium Black-Contact Panel Mounting',
    desc: 'On-roof installation showing the secure mounting of premium black panels on a residential tin roof.',
    src: vid11,
    category: 'Installation',
  },
  {
    id: 3,
    title: 'CEC-Accredited Smart Battery Cabling',
    desc: 'Detailed look at compliance-focused high-voltage battery cabling and connection work.',
    src: vid12,
    category: 'Battery Storage',
  },
  {
    id: 4,
    title: 'Residential Solar Array Aerial Flyover',
    desc: 'Drone footage of a newly finished premium residential solar and battery storage installation.',
    src: vid4,
    category: 'Showcase',
  },
  {
    id: 5,
    title: 'Commercial Warehouse Solar Array Layout',
    desc: 'Walkthrough of the 120kW commercial solar array on a warehouse rooftop.',
    src: vid8,
    category: 'Commercial',
  },
  {
    id: 6,
    title: 'FoxESS Hybrid Battery Retrofit & Commissioning',
    desc: 'Commissioning and FoxCloud app sync of a newly retrofitted FoxESS battery and hybrid inverter system.',
    src: vid9,
    category: 'Battery Retrofit',
  },
]
 
interface Project {
  id: number
  title: string
  category: 'residential' | 'commercial' | 'off-grid' | 'battery'
  categoryLabel: string
  location: string
  size: string
  image: string
  panels: string
  inverter: string
  battery?: string
  dailyYield: string
  annualSavings: string
  commissionDate: string
  description: string
  challenge: string
  solution: string
  testimonial: {
    quote: string
    author: string
    role: string
  }
}

export default function ProjectsGrid() {
  const [activeTab, setActiveTab] = useState<string>('all')
  const [selectedProject, setSelectedProject] = useState<Project | null>(null)
  const [showAllVideos, setShowAllVideos] = useState(false)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768)
    }
    checkMobile()
    window.addEventListener('resize', checkMobile)
    return () => window.removeEventListener('resize', checkMobile)
  }, [])

  const displayedVideos = isMobile && !showAllVideos ? videos.slice(0, 2) : videos

  const projects: Project[] = [
    {
      id: 1,
      title: 'FoxESS EQ4800 Residential Hybrid System',
      category: 'residential',
      categoryLabel: 'Residential Solar & FoxESS',
      location: 'Parramatta, NSW',
      size: '13.2kW Solar + 19.2kWh FoxESS',
      image: img1,
      panels: 'AIKO 440W All-Black Panels (30 units)',
      inverter: 'FoxESS H1-5.0-E Hybrid Inverter',
      battery: 'FoxESS EQ4800 (4 Modules — 19.2kWh)',
      dailyYield: '58 kWh Avg.',
      annualSavings: '$3,800+',
      commissionDate: 'March 2026',
      description: 'A flagship Sydney residential installation combining all-black solar panels with a modular FoxESS EQ4800 battery stack for day-and-night energy independence.',
      challenge: 'The household had high evening air-conditioning usage and needed a neat, wall-mounted battery setup inside a compact brick garage.',
      solution: 'We engineered a 13.2kW solar array paired with a FoxESS H1 hybrid inverter and 19.2kWh EQ4800 battery stack, complete with clean conduit routing and backup circuit protection.',
      testimonial: {
        quote: 'Solearth designed a clean FoxESS setup that fits our garage neatly. Our electricity bills dropped dramatically from the very first month.',
        author: 'Sarah & David K.',
        role: 'Homeowners'
      }
    },
    {
      id: 2,
      title: 'Three-Phase Commercial FoxESS Storage',
      category: 'commercial',
      categoryLabel: 'Commercial & Industrial',
      location: 'Wetherill Park, NSW',
      size: '100kW Solar + FoxESS 3-Phase',
      image: img2,
      panels: 'Jinko Solar 475W Tiger Neo TOPCon (210 units)',
      inverter: 'FoxESS Three-Phase Inverter Array',
      battery: 'FoxESS High-Voltage Commercial Storage',
      dailyYield: '420 kWh Avg.',
      annualSavings: '$26,500+',
      commissionDate: 'November 2025',
      description: 'Large-scale commercial roof design engineered to offset daytime manufacturing loads and store surplus energy with FoxESS hardware.',
      challenge: 'High operational daytime loads and strict grid export limits required accurate smart-meter export limiting.',
      solution: 'We deployed a 100kW rooftop array with FoxESS zero-export limiting meters and three-phase load balancing to match warehouse operating hours.',
      testimonial: {
        quote: 'The return on investment was clear from day one. Solearth handled all network approvals and FoxESS commissioning seamlessly.',
        author: 'Robert Vance',
        role: 'Operations Director'
      }
    },
    {
      id: 3,
      title: 'High-Capacity FoxESS Mira HV26 Estate',
      category: 'off-grid',
      categoryLabel: 'Off-Grid / Hybrid',
      location: 'Penrith, NSW',
      size: '20kW Solar + 20.8kWh FoxESS',
      image: img3,
      panels: 'Canadian Solar 445W Bifacial (44 units)',
      inverter: 'FoxESS KH8 Hybrid Inverter',
      battery: 'FoxESS Mira HV26 (8 Modules — 20.8kWh)',
      dailyYield: '95 kWh Avg.',
      annualSavings: '$4,900+',
      commissionDate: 'January 2026',
      description: 'An expandable FoxESS Mira HV26 high-voltage battery system built for large acreage homes needing reliable backup and overnight storage.',
      challenge: 'Frequent rural voltage fluctuations and high evening loads required dependable backup protection and high-voltage battery efficiency.',
      solution: 'We installed a custom FoxESS KH8 hybrid inverter paired with an 8-module FoxESS Mira HV26 stack, configured with automatic backup circuits.',
      testimonial: {
        quote: 'We have complete peace of mind during storms. Even when the street loses power, our essential circuits stay running smoothly.',
        author: 'Gregory & Helen M.',
        role: 'Property Owners'
      }
    },
    {
      id: 4,
      title: 'FoxESS ECS4300H Family Home System',
      category: 'residential',
      categoryLabel: 'Residential Solar & FoxESS',
      location: 'Castle Hill, NSW',
      size: '10.3kW Solar + 17.2kWh FoxESS',
      image: img4,
      panels: 'Trina Solar Vertex S+ 430W (24 units)',
      inverter: 'FoxESS H3-10.0-E Three-Phase Hybrid',
      battery: 'FoxESS ECS4300H (4 Modules — 17.2kWh)',
      dailyYield: '44 kWh Avg.',
      annualSavings: '$3,100+',
      commissionDate: 'February 2026',
      description: 'A balanced three-phase residential FoxESS installation engineered for a modern family home with ducted air-conditioning and evening EV charging.',
      challenge: 'Three-phase households often face uneven phase draw during evening peak tariff hours.',
      solution: 'We installed a FoxESS H3-10.0-E three-phase hybrid inverter matched with a 17.2kWh FoxESS ECS4300H battery stack for balanced three-phase export and self-consumption.',
      testimonial: {
        quote: 'The workmanship was spotless, the cable management is super neat, and the FoxCloud app makes tracking our battery effortless.',
        author: 'Mark Benson',
        role: 'Resident'
      }
    },
    {
      id: 5,
      title: 'Commercial Office & FoxESS EV Hub',
      category: 'commercial',
      categoryLabel: 'Commercial & Industrial',
      location: 'Parramatta CBD, NSW',
      size: '60kW Solar + FoxESS Storage',
      image: img5,
      panels: 'DAS Solar 435W Double-Glass Panels (138 units)',
      inverter: 'FoxESS Three-Phase Hybrid System',
      battery: 'FoxESS Modular High-Voltage Storage (40kWh)',
      dailyYield: '260 kWh Avg.',
      annualSavings: '$16,800+',
      commissionDate: 'October 2025',
      description: 'A combined commercial solar and FoxESS battery installation supplying an office building and smart EV charging bays.',
      challenge: 'Afternoon EV charging spikes created peak demand charges while key office server circuits needed reliable backup.',
      solution: 'We integrated a 60kW PV array with FoxESS high-voltage battery storage programmed for peak-shaving and essential circuit backup.',
      testimonial: {
        quote: 'Our tenants love the solar-powered EV charging, and Solearth’s FoxESS commissioning support was first-class.',
        author: 'Linda Sterling',
        role: 'Property Manager'
      }
    },
    {
      id: 6,
      title: 'Dual FoxESS EP11 Home Battery Retrofit',
      category: 'battery',
      categoryLabel: 'Battery Storage',
      location: 'Liverpool, NSW',
      size: '20.72kWh FoxESS EP11 Retrofit',
      image: img6,
      panels: 'Existing Solar System (6.6kW)',
      inverter: 'FoxESS H1-6.0-E Hybrid Inverter',
      battery: 'FoxESS EP11 Dual Unit (20.72kWh)',
      dailyYield: '20.72 kWh Storage Capacity',
      annualSavings: '$2,100+',
      commissionDate: 'April 2026',
      description: 'A slimline wall-mounted dual FoxESS EP11 battery retrofit added to an existing 6.6kW solar home for maximum evening savings and blackout backup.',
      challenge: 'The client wanted high battery capacity without sacrificing garage floor space and needed compatibility with their existing rooftop array.',
      solution: 'We retrofitted dual IP65-rated FoxESS EP11 wall batteries paired with a FoxESS H1-6.0-E hybrid inverter, leaving the garage floor completely clear.',
      testimonial: {
        quote: 'Solearth explained every detail of the FoxESS EP11 setup and walked us through the app after installation. Couldn’t be happier.',
        author: 'Thomas R.',
        role: 'Homeowner'
      }
    },
    {
      id: 7,
      title: 'Regional Logistics & FoxESS Backup Array',
      category: 'commercial',
      categoryLabel: 'Commercial & Industrial',
      location: 'Newcastle, NSW',
      size: '150kW Solar + FoxESS Storage',
      image: img7,
      panels: 'Jinko Solar 475W Tiger Neo TOPCon (316 units)',
      inverter: 'FoxESS Commercial Inverter System',
      battery: 'FoxESS Modular Storage Bank',
      dailyYield: '640 kWh Avg.',
      annualSavings: '$41,000+',
      commissionDate: 'January 2026',
      description: 'A high-output commercial installation engineered to offset heavy daytime warehouse and cooling loads across Newcastle.',
      challenge: 'Continuous daytime refrigeration loads required stable voltage and zero disruption to daily warehouse operations during installation.',
      solution: 'Our team staged the 150kW rooftop installation and FoxESS inverter integration cleanly outside peak dispatch windows.',
      testimonial: {
        quote: 'Solearth delivered on schedule with zero downtime to our facility. Their workmanship and post-install checks were outstanding.',
        author: 'Marcus Vance',
        role: 'Operations Director'
      }
    }
  ]

  const filteredProjects = activeTab === 'all'
    ? projects
    : projects.filter(p => p.category === activeTab)

  const tabs = [
    { id: 'all', label: 'All Projects' },
    { id: 'residential', label: 'Residential Solar' },
    { id: 'commercial', label: 'Commercial & Industrial' },
    { id: 'off-grid', label: 'Off-Grid / Hybrid' },
    { id: 'battery', label: 'Battery Storage' }
  ]

  return (
    <section className="py-12 md:py-20 bg-white" id="portfolio">
      <style dangerouslySetInnerHTML={{__html: `
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}} />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-4">
          <div className="flex items-center justify-center space-x-2.5">
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
            <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">Completed Works</span>
            <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
          </div>
          <h2 className="text-2xl sm:text-3xl md:text-5xl font-black text-slate-900 tracking-tight leading-tight">
            FoxESS Installation Showcase 
          </h2>
          <p className="text-xs sm:text-sm md:text-base leading-relaxed text-slate-900 font-semibold">
            View our FoxESS Project Showcase of completed residential, commercial, and battery storage installations across Sydney &amp; NSW, highlighting neat workmanship and reliable energy performance.  </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex items-center justify-start lg:justify-center gap-2 mb-10 md:mb-12 border-b border-slate-250 pb-6 overflow-x-auto no-scrollbar whitespace-nowrap -mx-4 px-4 lg:mx-0 lg:px-0">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-black tracking-wider uppercase transition-all duration-200 cursor-pointer ${activeTab === tab.id
                ? 'bg-[#1B74BB] text-white shadow-lg shadow-blue-500/20'
                : 'bg-slate-50 hover:bg-slate-100 text-slate-800 hover:text-slate-900 border border-slate-400'
                }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="group bg-white rounded-2xl border border-slate-400 hover:border-[#1B74BB]/30 shadow-xl shadow-slate-400 hover:shadow-2xl overflow-hidden flex flex-col justify-between hover:-translate-y-1 transition-all duration-350"
            >
              <div>
                {/* Image Wrap */}
                <div className="relative h-48 sm:h-60 overflow-hidden bg-slate-900">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-slate-950/80 via-transparent to-transparent" />

                  {/* Category Tag */}
                  <span className="absolute top-4 left-4 bg-white/95 backdrop-blur-md text-[#1B74BB] text-[10px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-sm">
                    {project.categoryLabel}
                  </span>
                </div>

                {/* Card Content */}
                <div className="p-5 sm:p-6 text-left">
                  <h3 className="text-base sm:text-lg font-black text-slate-900 leading-snug group-hover:text-[#1B74BB] transition-colors line-clamp-2">
                    {project.title}
                  </h3>
                </div>
              </div>

              {/* Read More button */}
              <div className="px-5 pb-5 sm:px-6 sm:pb-6">
                <button
                  onClick={() => setSelectedProject(project)}
                  className="w-full py-2.5 bg-slate-50 hover:bg-[#1B74BB] hover:text-white text-slate-700 font-extrabold text-xs uppercase tracking-wider rounded-xl border border-slate-200 transition-all cursor-pointer text-center block"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 && (
          <div className="text-center py-20 bg-slate-50 rounded-2xl border border-dashed border-slate-200">
            <Info className="w-12 h-12 text-slate-900 mx-auto mb-4" />
            <h3 className="text-lg font-bold text-slate-700">No projects found</h3>
            <p className="text-xs text-slate-900 font-semibold mt-1">We are updating this category soon.</p>
          </div>
        )}

        {/* ── VIDEO GALLERY SECTION ── */}
        <div className="mt-20 pt-16 border-t border-slate-200">
          <div className="text-center max-w-3xl mx-auto mb-10 md:mb-12 space-y-4">
            <div className="flex items-center justify-center space-x-2.5">
              <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
              <span className="text-xs font-bold text-[#1B74BB] uppercase tracking-widest">On-Site Footage</span>
              <span className="h-0.5 w-8 bg-[#FCC200] rounded-full" />
            </div>
            <h3 className="text-xl sm:text-2xl md:text-4xl font-black text-slate-900 tracking-tight leading-tight">
              Real Installation Video Gallery
            </h3>
            <p className="text-xs sm:text-sm leading-relaxed text-slate-650 font-semibold">
              Watch our CEC-accredited solar installers and engineering teams in action across various commercial, residential, and off-grid project sites.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {displayedVideos.map((vid) => (
              <div
                key={vid.id}
                className="group bg-[#0c1524] rounded-2xl border border-slate-800 overflow-hidden flex flex-col justify-between hover:border-[#1B74BB]/60 hover:-translate-y-1 transition-all duration-300 shadow-xl shadow-slate-300"
              >
                <div>
                  {/* Video Player */}
                  <div className="relative h-48 sm:h-60 bg-black flex items-center justify-center overflow-hidden">
                    <video
                      src={vid.src}
                      controls
                      playsInline
                      preload="metadata"
                      className="w-full h-full object-cover"
                    />
                    <span className="absolute top-4 left-4 bg-[#FCC200] text-slate-950 text-[9px] font-black uppercase tracking-wider px-3 py-1 rounded-full shadow-md z-10">
                      {vid.category}
                    </span>
                  </div>

                  {/* Info */}
                  <div className="p-5 sm:p-6 text-left space-y-2">
                    <h3 className="text-base sm:text-lg font-black text-white leading-snug group-hover:text-[#2AA9E4] transition-colors line-clamp-1">
                      {vid.title}
                    </h3>
                    <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">
                      {vid.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {isMobile && (
            <div className="mt-8 flex justify-center animate-in fade-in slide-in-from-bottom-2 duration-300">
              <button
                onClick={() => setShowAllVideos(!showAllVideos)}
                className="px-6 py-3 bg-[#1B74BB] hover:bg-[#003375] text-white text-xs font-black uppercase tracking-wider rounded-xl transition-all cursor-pointer shadow-md hover:shadow-lg border-none active:scale-95"
              >
                {showAllVideos ? 'Show Less Videos' : 'Show More Videos'}
              </button>
            </div>
          )}
        </div>

      </div>

      {/* Case Study Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-slate-950/75 backdrop-blur-md transition-opacity"
            onClick={() => setSelectedProject(null)}
          />

          {/* Modal Container */}
          <div className="relative bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] md:max-h-[85vh] flex flex-col md:grid md:grid-cols-12 border border-slate-250 overflow-y-auto md:overflow-hidden z-10 animate-in fade-in zoom-in-95 duration-200">

            {/* Top accent bar */}
            <div className="absolute top-0 left-0 right-0 h-1.5 bg-linear-to-r from-[#1B74BB] via-[#FCC200] to-[#2AA9E4] z-30" />

            {/* Close button on absolute top-right of container */}
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-30 p-2 rounded-full bg-slate-100/90 text-slate-750 hover:bg-slate-200 hover:text-slate-900 transition-all cursor-pointer shadow-sm"
            >
              <X className="h-4.5 w-4.5" />
            </button>

            {/* Left Column: Image Banner */}
            <div className="relative h-48 sm:h-60 md:h-auto md:col-span-5 bg-slate-950 flex flex-col justify-end shrink-0">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                className="absolute inset-0 w-full h-full object-cover opacity-90"
              />
              <div className="absolute inset-0 bg-linear-to-t from-slate-950 via-slate-950/20 to-transparent" />

              <div className="relative p-6 text-white text-left space-y-2 z-10">
                <span className="bg-[#FCC200] text-slate-950 text-[10px] font-black uppercase tracking-widest px-3 py-1 rounded-full w-fit block">
                  {selectedProject.categoryLabel}
                </span>
                <h3 className="text-xl sm:text-2xl md:text-3xl font-black tracking-tight leading-tight">
                  {selectedProject.title}
                </h3>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-white/80 text-xs font-semibold">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#2AA9E4]" />
                    {selectedProject.location}
                  </span>
                  <span>• Commissioned: {selectedProject.commissionDate}</span>
                </div>
              </div>
            </div>

            {/* Right Column: Scrollable Body Details */}
            <div className="md:col-span-7 flex flex-col overflow-y-visible md:overflow-y-auto max-h-none md:max-h-[85vh] pt-4 md:pt-8">
              <div className="p-5 sm:p-8 space-y-6 text-left">

                {/* Specs Grid */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-slate-50 p-4 rounded-xl border border-slate-100">
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-black uppercase tracking-wider text-slate-900">System Size</span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#1B74BB]">{selectedProject.size}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-black uppercase tracking-wider text-slate-900">Daily Gen</span>
                    <span className="text-xs sm:text-sm font-extrabold text-[#1B74BB]">{selectedProject.dailyYield}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-black uppercase tracking-wider text-slate-900">Annual Savings</span>
                    <span className="text-xs sm:text-sm font-extrabold text-emerald-600">{selectedProject.annualSavings}</span>
                  </div>
                  <div className="space-y-0.5">
                    <span className="block text-[9px] font-black uppercase tracking-wider text-slate-900">Compliance</span>
                    <span className="text-[10px] sm:text-xs font-extrabold text-[#1B74BB] flex items-center gap-1">
                      <ShieldCheck className="w-4 h-4 text-emerald-500" />
                      CEC Accredited
                    </span>
                  </div>
                </div>

                {/* Description */}
                <div className="space-y-2">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-800 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-[#FCC200] fill-[#FCC200]" />
                    Project Overview
                  </h4>
                  <p className="text-slate-800 text-xs sm:text-sm leading-relaxed font-semibold">
                    {selectedProject.description}
                  </p>
                </div>

                {/* Challenge vs Solution */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-slate-100">
                  <div className="space-y-1">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-red-500">The Challenge</h5>
                    <p className="text-slate-800 text-xs leading-relaxed font-medium bg-red-50/50 p-3 rounded-lg border border-red-100/50">
                      {selectedProject.challenge}
                    </p>
                  </div>
                  <div className="space-y-1">
                    <h5 className="text-[10px] font-black uppercase tracking-widest text-emerald-600">The Solution</h5>
                    <p className="text-slate-800 text-xs leading-relaxed font-medium bg-emerald-50/50 p-3 rounded-lg border border-emerald-100/50">
                      {selectedProject.solution}
                    </p>
                  </div>
                </div>

                {/* Equipment & Materials */}
                <div className="pt-4 border-t border-slate-100 space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-slate-800">Installed Equipment Specs</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                      <span className="block text-[8px] font-black text-slate-900 uppercase tracking-wider">Solar Panels</span>
                      <span className="text-[10px] font-bold text-slate-700 mt-0.5 block">{selectedProject.panels}</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                      <span className="block text-[8px] font-black text-slate-900 uppercase tracking-wider">Inverter</span>
                      <span className="text-[10px] font-bold text-slate-700 mt-0.5 block">{selectedProject.inverter}</span>
                    </div>
                    <div className="p-2.5 bg-slate-50 rounded-lg border border-slate-100">
                      <span className="block text-[8px] font-black text-slate-900 uppercase tracking-wider">Battery</span>
                      <span className="text-[10px] font-bold text-slate-700 mt-0.5 block">
                        {selectedProject.battery || 'No Battery Configured'}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-[#1B74BB]/5 p-4 sm:p-5 rounded-2xl border border-[#1B74BB]/10 relative">
                  <span className="absolute -top-3 left-4 text-3xl text-[#FCC200] font-serif">“</span>
                  <p className="italic text-slate-700 text-xs sm:text-sm leading-relaxed font-semibold relative z-10 pl-2">
                    {selectedProject.testimonial.quote}
                  </p>
                  <div className="mt-3 pt-2.5 border-t border-slate-200/50 flex items-center justify-between text-xs font-bold text-slate-800">
                    <span>{selectedProject.testimonial.author}</span>
                    <span className="text-slate-900 font-extrabold uppercase tracking-wider text-[9px]">
                      {selectedProject.testimonial.role}
                    </span>
                  </div>
                </div>

                {/* Action Button */}
                <div className="flex justify-end pt-2">
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-750 font-extrabold text-xs uppercase tracking-wider rounded-xl transition-all cursor-pointer border-none"
                  >
                    Close Details
                  </button>
                </div>

              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
}
