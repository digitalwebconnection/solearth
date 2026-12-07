import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const distDir = path.join(rootDir, 'dist')

if (!fs.existsSync(distDir)) {
  console.error('dist directory does not exist. Run vite build first.')
  process.exit(1)
}

const templatePath = path.join(distDir, 'index.html')
if (!fs.existsSync(templatePath)) {
  console.error('dist/index.html does not exist.')
  process.exit(1)
}

const template = fs.readFileSync(templatePath, 'utf8')

const routes = [
  // Core Pages
  {
    path: '/about',
    title: 'About Us | SolEarth Energy Australia',
    description: "Discover SolEarth Energy's mission, values, and commitment to delivering CEC-approved solar and battery storage systems across NSW and Australia.",
    h1: 'About SolEarth Energy Australia',
    content: '<p>Headquartered in Norwest NSW, SolEarth Energy is a Clean Energy Council Approved Solar Retailer dedicated to delivering high-efficiency renewable energy solutions for Australian homes and commercial enterprises. Rated 5.0 stars from 35+ verified Google reviews.</p>'
  },
  {
    path: '/projects',
    title: 'Our Projects | Solar & Battery Showcases | SolEarth Energy',
    description: 'Explore recent residential, commercial, and hybrid battery solar installations completed across Sydney, The Hills District, and NSW by SolEarth Energy.',
    h1: 'Completed Solar & Battery Installations',
    content: '<p>Browse our extensive project portfolio featuring residential rooftop solar installations, Tesla Powerwall & Sungrow battery storage systems, and commercial solar arrays across Greater Sydney.</p>'
  },
  {
    path: '/contact',
    title: 'Contact Us | Free Solar & Battery Quote | SolEarth Energy',
    description: 'Speak with a CEC-accredited solar engineer at SolEarth Energy. Call +61 435 359 431 or visit our Norwest head office at Suite 20, 1 Maitland Place.',
    h1: 'Contact SolEarth Energy Norwest',
    content: '<p>Head Office: Suite 20/1 Maitland Pl, Norwest NSW 2153. Phone: +61 435 359 431. Email: info@solearthenergy.com.au. Open Mon-Fri 8am-6pm. Free site assessments and quotes available.</p>'
  },
  {
    path: '/privacy-policy',
    title: 'Privacy Policy | SolEarth Energy',
    description: 'Privacy Policy of SolEarth Energy regarding data collection and Australian Privacy Principles.',
    h1: 'Privacy Policy',
    content: '<p>SolEarth Energy respects your privacy and is committed to protecting your personal information in accordance with Australian Privacy Principles.</p>'
  },
  {
    path: '/terms-conditions',
    title: 'Terms & Conditions | SolEarth Energy',
    description: 'Terms and conditions for SolEarth Energy solar installations, equipment warranties, and quotes.',
    h1: 'Terms and Conditions',
    content: '<p>View the terms of supply, installation, warranty, and payment for SolEarth Energy products and services.</p>'
  },
  {
    path: '/complaints-policy',
    title: 'Complaints Policy | SolEarth Energy',
    description: 'SolEarth Energy complaints handling procedure and Clean Energy Council dispute escalation paths.',
    h1: 'Complaints Policy & Handling Procedure',
    content: '<p>SolEarth Energy is committed to resolving customer complaints fairly, transparently, and promptly under the Clean Energy Council Approved Solar Retailer Code of Conduct.</p>'
  },
  // Lead Guides
  {
    path: '/nsw-battery-rebate',
    title: 'NSW Battery Rebate 2026 | Save Up to $2,400 on Home Batteries | SolEarth Energy',
    description: 'Claim up to $2,400 off solar battery installation in NSW under the Peak Demand Reduction Scheme (PDRS). Check eligibility and approved batteries with SolEarth Energy.',
    h1: 'NSW Battery Rebate 2026: Peak Demand Reduction Scheme Guide',
    content: '<p>Save up to $2,400 on your home battery installation in NSW with SolEarth Energy. Upfront point-of-sale discounts applied directly to your quote. Additional $250-$400 VPP bonus available. Approved for Tesla Powerwall, Sungrow, Anker SOLIX, FoxESS, and more.</p>'
  },
  {
    path: '/solar-system-costs',
    title: 'Solar System Costs Sydney NSW 2026 | Pricing, ROI & Payback Guide | SolEarth Energy',
    description: 'Complete guide to solar system costs in Sydney NSW for 6.6kW, 10.3kW, 13.2kW solar panels and battery storage. Learn about STC rebate savings and payback periods.',
    h1: 'Solar System Costs & Payback Guide: Sydney & NSW 2026',
    content: '<p>Turnkey solar pricing in Sydney: 6.6kW system: $3,500-$5,500 (Payback: 2.5-3.5 yrs); 10.3kW system: $5,800-$8,200 (Payback: 2.8-3.8 yrs); 13.2kW system: $7,500-$10,500; Battery storage: $6,500-$11,500 after NSW PDRS rebate.</p>'
  },
  // Suburb Pages (Norwest, Castle Hill, Baulkham Hills, Kellyville, Rouse Hill, Hills District)
  {
    path: '/locations/norwest',
    title: 'Solar Battery Installation Norwest NSW | SolEarth Energy',
    description: "Looking for solar battery installation in Norwest NSW? SolEarth Energy's head office is at Suite 20, 1 Maitland Place, Norwest. 5.0-star rated CEC approved solar & battery installer.",
    h1: 'Solar Battery Installation & Solar Panels Norwest NSW',
    content: '<p>Located in Norwest Business Park at Suite 20, 1 Maitland Place. Top-rated 5.0-star CEC Approved Solar Retailer providing high-efficiency rooftop solar systems, Tesla Powerwall & Sungrow battery storage installations, and NSW battery rebates (up to $2,400 off).</p>'
  },
  {
    path: '/locations/castle-hill',
    title: 'Solar Panels & Battery Installation Castle Hill | SolEarth Energy',
    description: 'Looking for top-rated solar installers in Castle Hill? SolEarth Energy delivers CEC-approved solar panel systems & battery installations across Castle Hill NSW.',
    h1: 'Solar Panels & Solar Battery Installation in Castle Hill NSW',
    content: '<p>Clean Energy Council Approved Solar Retailer serving Castle Hill 2154. Premium N-Type monocrystalline solar arrays, hybrid battery installations, and expert local Hills District support.</p>'
  },
  {
    path: '/locations/baulkham-hills',
    title: 'Solar Installer Baulkham Hills NSW | SolEarth Energy',
    description: 'Reliable, CEC-accredited solar panel and battery storage installations in Baulkham Hills NSW. Call SolEarth Energy at 0435 359 431 for a free quote.',
    h1: 'Solar Panels & Battery Installers in Baulkham Hills NSW',
    content: '<p>High-efficiency solar systems and battery backup for Baulkham Hills families. Fast quoting, shade-optimised inverters, and full Endeavour Energy grid approval management.</p>'
  },
  {
    path: '/locations/kellyville',
    title: 'Solar Installer Kellyville & North Kellyville NSW | SolEarth Energy',
    description: 'Top solar panel and battery installation services in Kellyville and North Kellyville NSW. CEC approved solar retailer with 5.0-star customer ratings.',
    h1: 'Solar Panels & Battery Storage in Kellyville NSW',
    content: '<p>High-capacity 10.3kW, 13.2kW, and 20kW solar systems tailored to modern Kellyville homes. EV fast charger integration, battery blackout protection, and 25-year warranties.</p>'
  },
  {
    path: '/locations/rouse-hill',
    title: 'Solar Installer Rouse Hill NSW | SolEarth Energy',
    description: 'Premium solar panel installations and hybrid battery storage in Rouse Hill NSW. Local CEC-accredited solar engineers. Get your free assessment today.',
    h1: 'Solar Energy & Battery Installation in Rouse Hill NSW',
    content: '<p>Tier-1 all-black aesthetic solar panels, hybrid inverters, and smart battery storage in Rouse Hill. Claim up to $2,400 in NSW battery rebates.</p>'
  },
  {
    path: '/locations/hills-district',
    title: 'Best Solar Installers Hills District Sydney | SolEarth Energy',
    description: 'Rated 5.0 stars, SolEarth Energy is the best solar installer in the Hills District Sydney. CEC approved solar panel, battery storage & EV charger installations.',
    h1: 'Best Solar Installers in The Hills District Sydney',
    content: '<p>Rated 5.0 Stars with 35+ verified reviews. Headquartered at Suite 20, 1 Maitland Place in Norwest, SolEarth Energy provides premium residential and commercial solar installations across The Hills District.</p>'
  },
  // Residential Systems
  {
    path: '/residential/6-6kw',
    title: '6.6kW Residential Solar System | SolEarth Energy',
    description: "SolEarth Energy's 6.6kW residential solar package: 15 x 440W Tier-1 panels, 5kW inverter, fast payback and maximum efficiency.",
    h1: '6.6kW Residential Solar Power Package',
    content: '<p>Ideal for Australian homes with quarterly power bills between $400 and $700. Features 15-16 Tier-1 N-Type panels and a high-efficiency 5kW inverter. Est. savings: $1,200-$1,800/yr.</p>'
  },
  {
    path: '/residential/10-3kw',
    title: '10.3kW Residential Solar System | SolEarth Energy',
    description: 'High-output 10.3kW solar panel system for medium-to-large Australian homes. 23 x Tier-1 panels with hybrid battery expandability.',
    h1: '10.3kW High-Yield Solar Package',
    content: '<p>Perfect for large 4-5 bedroom homes with ducted air conditioning or pool. Features 23 x 450W Tier-1 panels and smart monitoring. Est. savings: $2,200-$3,200/yr.</p>'
  },
  {
    path: '/residential/13-2kw',
    title: '13.2kW Residential Solar System | SolEarth Energy',
    description: 'Max-capacity 13.2kW solar package for high electricity consumption and multi-generational households in Sydney.',
    h1: '13.2kW Premium Residential Solar System',
    content: '<p>Generates 50-60 kWh of clean power daily. Designed for high electricity usage, 3-phase connections, and seamless battery integration. Est. savings: $3,000-$4,200/yr.</p>'
  },
  {
    path: '/residential/20kw',
    title: '20kW Residential Solar System | SolEarth Energy',
    description: 'Commercial-grade 20kW solar power system for large suburban properties and prestige estates.',
    h1: '20kW High-Capacity Solar Energy System',
    content: '<p>Designed for large properties, luxury homes, and acreage in The Hills District. Provides massive energy yield and near-zero grid electricity dependence.</p>'
  },
  {
    path: '/residential/ev-charger',
    title: 'Solar EV Charger Installation Sydney | SolEarth Energy',
    description: 'Fast, smart electric vehicle charger installations powered by rooftop solar in Sydney and NSW.',
    h1: 'Smart Solar Electric Vehicle (EV) Charger Installation',
    content: '<p>Charge your electric vehicle with 100% free sunshine. Intelligent level 2 EV fast-chargers compatible with Tesla, BYD, Hyundai, Kia, BMW, and all Type 2 EVs.</p>'
  },
  // Commercial Systems
  {
    path: '/commercial/30kw',
    title: '30kW Commercial Solar System | SolEarth Energy',
    description: 'Commercial 30kW rooftop solar system for small businesses, offices, and retail premises.',
    h1: '30kW Commercial Solar Energy System',
    content: '<p>Slashes business operating expenses. Generates ~120 kWh per day, offsetting daytime refrigeration, lighting, and air conditioning costs.</p>'
  },
  {
    path: '/commercial/50kw',
    title: '50kW Commercial Solar System | SolEarth Energy',
    description: 'High-capacity 50kW commercial solar installation for warehouses, manufacturing, and commercial buildings.',
    h1: '50kW Commercial Solar System',
    content: '<p>High-yield commercial solar investment generating ~200 kWh daily. Accelerated asset depreciation and significant tax advantages.</p>'
  },
  {
    path: '/commercial/100kw',
    title: '100kW Commercial Solar System | SolEarth Energy',
    description: 'Turnkey 100kW commercial solar systems and large-scale industrial installations across NSW.',
    h1: '100kW Industrial & Commercial Solar Power',
    content: '<p>Large-scale solar engineering for commercial and industrial facilities. High-efficiency generation yielding $25,000 to $40,000+ in annual energy savings.</p>'
  },
  // Services
  {
    path: '/services/installation',
    title: 'Solar Panel Systems Installation Sydney | SolEarth Energy',
    description: 'CEC-accredited solar panel system design and installation across Sydney and NSW by SolEarth Energy.',
    h1: 'Professional Solar Panel Systems Installation in Sydney',
    content: '<p>Licensed solar electricians ensuring 100% Australian Standards compliance, DNSP grid approval, and 10-year workmanship warranties.</p>'
  },
  {
    path: '/services/cleaning',
    title: 'Solar Panel Cleaning & Maintenance Sydney | SolEarth Energy',
    description: 'Professional solar panel cleaning services to restore up to 25% lost energy efficiency.',
    h1: 'Professional Solar Panel Cleaning in Sydney',
    content: '<p>Purified de-ionised water cleaning to remove dust, soot, lichen, and bird droppings without scratching panel glass or voiding warranties.</p>'
  },
  {
    path: '/services/maintenance',
    title: 'Solar System Maintenance & Fault Repairs | SolEarth Energy',
    description: 'Comprehensive solar inverter diagnostics, electrical testing, and maintenance across Sydney.',
    h1: 'Solar System Maintenance, Inspection & Fault Finding',
    content: '<p>Inverter error troubleshooting, isolator testing, thermal imaging, and performance auditing for existing solar arrays.</p>'
  },
  // Products - Solar Panels
  {
    path: '/product/jinko-solar-panels',
    title: 'Jinko Solar Panels Australia | SolEarth Energy',
    description: 'Jinko Solar Tiger Neo N-Type TOPCon panels in Australia. High efficiency, bifacial technology, 25-year warranty.',
    h1: 'Jinko Solar Panels Australia',
    content: '<p>World-leading N-Type TOPCon solar cell technology with up to 22.5% module efficiency and superior low-light performance.</p>'
  },
  {
    path: '/product/ja-solar-panels',
    title: 'JA Solar Panels Australia | SolEarth Energy',
    description: 'JA Solar DeepBlue 4.0 Pro solar panels. Tier-1 reliability, high energy yield, and durable Australian construction.',
    h1: 'JA Solar Panels Australia',
    content: '<p>Tier-1 Bloomberg NEF ranked panels delivering exceptional temperature coefficient performance under harsh Australian summers.</p>'
  },
  {
    path: '/product/aiko-solar-panels',
    title: 'AIKO Solar Panels Australia | SolEarth Energy',
    description: 'AIKO Neostar All-Black ABC solar panels with up to 24% module efficiency and partial shade optimisation.',
    h1: 'AIKO Solar Panels Australia',
    content: '<p>Breakthrough All-Back-Contact (ABC) technology offering world-record residential efficiency and sleek aesthetic appearance.</p>'
  },
  {
    path: '/product/canadian-solar-panels',
    title: 'Canadian Solar Panels Australia | SolEarth Energy',
    description: 'Canadian Solar HiKu & BiHiKu high-power dual-cell solar modules for residential and commercial systems.',
    h1: 'Canadian Solar Panels Australia',
    content: '<p>Proven reliability with over 20 years in the Australian market. High-output mono-PERC and TOPCon cell architecture.</p>'
  },
  {
    path: '/product/das-solar-panels',
    title: 'DAS Solar Panels Australia | SolEarth Energy',
    description: 'DAS Solar N-Type bifacial solar panels. Ultra-low degradation and 30-year linear power warranty.',
    h1: 'DAS Solar Panels Australia',
    content: '<p>Cutting-edge N-Type cell technology with zero Light Induced Degradation (LID) and enhanced rear-side light capture.</p>'
  },
  {
    path: '/product/dmegc-solar-panels',
    title: 'DMEGC Solar Panels Australia | SolEarth Energy',
    description: 'DMEGC Infinity RT N-Type solar panels with black frame design and high wind-load ratings.',
    h1: 'DMEGC Solar Panels Australia',
    content: '<p>Reliable Tier-1 solar modules engineered for residential rooftop installations with comprehensive 25-year product warranty.</p>'
  },
  {
    path: '/product/eging-solar-panels',
    title: 'EGing Solar Panels Australia | SolEarth Energy',
    description: 'EGing PV high-efficiency monocrystalline solar panels with CEC approval and robust warranty support.',
    h1: 'EGing Solar Panels Australia',
    content: '<p>State-of-the-art photovoltaic manufacturing delivering high module efficiency and stable Australian performance.</p>'
  },
  {
    path: '/product/risen-solar-panels',
    title: 'Risen Solar Panels Australia | SolEarth Energy',
    description: 'Risen Energy Titan series solar panels with low thermal coefficient and anti-PID technology.',
    h1: 'Risen Solar Panels Australia',
    content: '<p>Cost-effective Tier-1 solar panels offering high energy yield for budget-conscious homeowners looking for rapid payback.</p>'
  },
  {
    path: '/product/trina-solar-panels',
    title: 'Trina Solar Panels Australia | SolEarth Energy',
    description: 'Trina Vertex S+ N-Type dual-glass solar panels. 25-year product and 30-year performance warranty.',
    h1: 'Trina Solar Panels Australia',
    content: '<p>Ultra-durable dual-glass design resistant to fire, salt spray, and extreme Australian hail conditions.</p>'
  },
  {
    path: '/product/longi-solar-panels',
    title: 'LONGi Solar Panels Australia | SolEarth Energy',
    description: 'LONGi Hi-MO X6 & Explorer series solar modules. Premium HPBC cell technology and high shade tolerance.',
    h1: 'LONGi Solar Panels Australia',
    content: '<p>Global market leader in monocrystalline solar technology, offering industry-leading reliability and aesthetic appeal.</p>'
  },
  // Inverters
  {
    path: '/product/goodwe-inverters',
    title: 'GoodWe Inverters Australia | SolEarth Energy',
    description: 'GoodWe smart solar inverters and hybrid battery inverters with WiFi monitoring and 10-year warranty.',
    h1: 'GoodWe Inverters Australia',
    content: '<p>Award-winning string and hybrid inverters with dual MPPTs, integrated DC isolators, and SEMS smart energy monitoring.</p>'
  },
  {
    path: '/product/sungrow-inverters',
    title: 'Sungrow Inverters Australia | SolEarth Energy',
    description: 'Sungrow residential and commercial solar inverters. 98.6% peak efficiency and built-in blackout protection.',
    h1: 'Sungrow Inverters Australia',
    content: '<p>Australia’s most popular inverter brand. Exceptional reliability, local Australian support, and iSolarCloud real-time app.</p>'
  },
  {
    path: '/product/growatt-inverters',
    title: 'Growatt Inverters Australia | SolEarth Energy',
    description: 'Growatt MIN & MOD series solar inverters with compact design and smart energy management.',
    h1: 'Growatt Inverters Australia',
    content: '<p>Highly reliable, feature-packed inverters providing outstanding value for residential solar installations.</p>'
  },
  {
    path: '/product/solis-inverters',
    title: 'Solis Inverters Australia | SolEarth Energy',
    description: 'Solis 6G residential string inverters with wide MPPT voltage range and ultra-quiet convection cooling.',
    h1: 'Solis Inverters Australia',
    content: '<p>High-reliability string inverters designed for complex multi-orientation rooftops and stable grid feeding.</p>'
  },
  {
    path: '/product/saj-inverters',
    title: 'SAJ Inverters Australia | SolEarth Energy',
    description: 'SAJ R5 & H2 series hybrid solar inverters with modular battery expandability and fast UPS backup.',
    h1: 'SAJ Inverters Australia',
    content: '<p>Modern hybrid inverters designed for smart energy self-consumption and battery storage integration.</p>'
  },
  {
    path: '/product/solix-inverters',
    title: 'Anker SOLIX Inverters Australia | SolEarth Energy',
    description: 'Anker SOLIX X1 hybrid solar inverters with 0ms microgrid switchover and modular expandability.',
    h1: 'Anker SOLIX Inverters Australia',
    content: '<p>State-of-the-art hybrid inverter technology with modular power electronics and storm-resistant IP65 rating.</p>'
  },
  // Batteries
  {
    path: '/product/foxess-battery',
    title: 'FoxESS Battery Storage Systems Australia | SolEarth Energy',
    description: 'FoxESS Energy Cube high-voltage lithium battery storage with 90% DoD and 10-year warranty.',
    h1: 'FoxESS Battery Systems Australia',
    content: '<p>Modular high-voltage lithium LFP battery storage approved for the NSW Peak Demand Reduction Scheme rebate.</p>'
  },
  {
    path: '/product/growatt-battery-systems',
    title: 'Growatt Battery Systems Australia | SolEarth Energy',
    description: 'Growatt ARK & APX high-voltage modular lithium batteries with cobalt-free LFP chemistry.',
    h1: 'Growatt Battery Systems Australia',
    content: '<p>Safe, scalable home battery storage allowing flexible capacity upgrades from 5kWh to 30kWh.</p>'
  },
  {
    path: '/product/saj-battery-systems',
    title: 'SAJ Battery Systems Australia | SolEarth Energy',
    description: 'SAJ B2 series lithium iron phosphate home battery systems with high safety and rapid charging.',
    h1: 'SAJ Battery Systems Australia',
    content: '<p>Compact and expandable home energy storage systems engineered for Australian climate resilience.</p>'
  },
  {
    path: '/product/anker-solix-battery-systems',
    title: 'Anker SOLIX Battery Systems Australia | SolEarth Energy',
    description: 'Anker SOLIX X1 Home Energy Storage System with 0ms UPS backup and extreme weather resilience.',
    h1: 'Anker SOLIX Battery Systems Australia',
    content: '<p>Premium home battery storage engineered to perform from -20°C to 55°C. Eligible for the NSW battery rebate.</p>'
  },
  {
    path: '/product/sungrow-battery-systems',
    title: 'Sungrow Battery Systems Australia | SolEarth Energy',
    description: 'Sungrow SBR high-voltage lithium battery storage systems with 9.6kWh to 25.6kWh modular capacity.',
    h1: 'Sungrow Battery Systems Australia',
    content: '<p>Market-leading modular lithium LFP battery storage with plug-and-play installation and 100% usable capacity.</p>'
  },
  {
    path: '/product/alpha-ess-battery-systems',
    title: 'Alpha ESS Battery Systems Australia | SolEarth Energy',
    description: 'Alpha ESS Smile series hybrid battery storage systems with integrated UPS and smart app controls.',
    h1: 'Alpha ESS Battery Systems Australia',
    content: '<p>Reliable all-in-one residential battery storage systems with high cycle life and VPP compatibility.</p>'
  },
  {
    path: '/product/neovolt-battery-systems',
    title: 'Neovolt Battery Systems Australia | SolEarth Energy',
    description: 'Neovolt smart residential energy storage systems designed for high-cycle Australian domestic use.',
    h1: 'Neovolt Battery Systems Australia',
    content: '<p>Smart hybrid lithium storage solutions offering seamless integration with rooftop solar and local energy tariffs.</p>'
  },
  {
    path: '/product/sigenergy-battery-systems',
    title: 'Sigenergy Battery Systems Australia | SolEarth Energy',
    description: 'SigenStor 5-in-1 energy storage system combining solar, battery, EV charging, and intelligent AI management.',
    h1: 'Sigenergy SigenStor Battery Systems Australia',
    content: '<p>Revolutionary 5-in-1 AI-powered energy storage system with DC fast vehicle charging and instant blackout backup.</p>'
  }
]

console.log(`Pre-rendering ${routes.length} static routes for search engines and AI crawlers...`)

routes.forEach((route) => {
  const targetDir = path.join(distDir, ...route.path.split('/').filter(Boolean))
  fs.mkdirSync(targetDir, { recursive: true })

  const canonicalUrl = `https://solearthenergy.com.au${route.path}`

  // Replace Title
  let html = template.replace(/<title>.*?<\/title>/, `<title>${route.title}</title>`)

  // Replace Description
  html = html.replace(/<meta name="description" content=".*?" \/>/, `<meta name="description" content="${route.description.replace(/"/g, '&quot;')}" />`)

  // Replace Canonical
  html = html.replace(/<link rel="canonical" href=".*?" \/>/, `<link rel="canonical" href="${canonicalUrl}" />`)

  // Replace OG / Twitter URL
  html = html.replace(/<meta property="og:url" content=".*?" \/>/, `<meta property="og:url" content="${canonicalUrl}" />`)
  html = html.replace(/<meta property="og:title" content=".*?" \/>/, `<meta property="og:title" content="${route.title.replace(/"/g, '&quot;')}" />`)
  html = html.replace(/<meta property="og:description" content=".*?" \/>/, `<meta property="og:description" content="${route.description.replace(/"/g, '&quot;')}" />`)
  html = html.replace(/<meta property="twitter:url" content=".*?" \/>/, `<meta property="twitter:url" content="${canonicalUrl}" />`)
  html = html.replace(/<meta property="twitter:title" content=".*?" \/>/, `<meta property="twitter:title" content="${route.title.replace(/"/g, '&quot;')}" />`)
  html = html.replace(/<meta property="twitter:description" content=".*?" \/>/, `<meta property="twitter:description" content="${route.description.replace(/"/g, '&quot;')}" />`)

  // Inject route-specific pre-rendered content into <div id="root">
  const routeContent = `
    <header style="padding: 20px; border-bottom: 1px solid #e2e8f0; max-width: 1200px; margin: 0 auto; font-family: sans-serif;">
      <nav style="display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 15px;">
        <div>
          <a href="/" style="text-decoration: none; font-size: 24px; font-weight: bold; color: #1B74BB;">SolEarth Energy</a>
          <p style="margin: 4px 0 0; font-size: 13px; color: #475569;">Clean Energy Council Approved Solar Retailer • Norwest NSW</p>
        </div>
        <div style="font-size: 14px; text-align: right;">
          <p style="margin: 0; font-weight: bold;">Direct: <a href="tel:0435359431" style="color: #1B74BB; text-decoration: none;">+61 435 359 431</a></p>
          <p style="margin: 4px 0 0;">Email: <a href="mailto:info@solearthenergy.com.au" style="color: #1B74BB; text-decoration: none;">info@solearthenergy.com.au</a></p>
        </div>
      </nav>
    </header>
    <main style="max-width: 1200px; margin: 0 auto; padding: 40px 20px; font-family: sans-serif; line-height: 1.6; color: #1e293b;">
      <h1 style="font-size: 32px; color: #0f172a; margin-bottom: 16px;">${route.h1}</h1>
      <div style="font-size: 16px; color: #334155; margin-bottom: 30px;">
        ${route.content}
      </div>
      <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; margin-top: 30px;">
        <h2 style="font-size: 18px; color: #1B74BB; margin-top: 0;">SolEarth Energy Business &amp; Contact Details</h2>
        <ul style="margin: 0; padding-left: 20px; font-size: 14px;">
          <li><strong>Head Office:</strong> Suite 20/1 Maitland Pl, Norwest NSW 2153, Australia</li>
          <li><strong>Phone Number:</strong> <a href="tel:0435359431">+61 435 359 431</a></li>
          <li><strong>Email:</strong> <a href="mailto:info@solearthenergy.com.au">info@solearthenergy.com.au</a></li>
          <li><strong>Trading Hours:</strong> Monday to Friday: 8:00 AM – 6:00 PM</li>
          <li><strong>Accreditation:</strong> Clean Energy Council (CEC) Approved Solar Retailer</li>
          <li><strong>Verified Customer Rating:</strong> 5.0 out of 5.0 Stars (Google Reviews)</li>
          <li><strong>Serving:</strong> Norwest, Castle Hill, Baulkham Hills, Kellyville, Rouse Hill, and The Hills District Sydney</li>
        </ul>
      </div>
      <div style="margin-top: 30px; font-size: 13px; color: #64748b;">
        <p><a href="/" style="color: #1B74BB; font-weight: bold;">← Back to SolEarth Energy Home</a> | <a href="/nsw-battery-rebate" style="color: #1B74BB; font-weight: bold;">NSW Battery Rebate Guide</a> | <a href="/solar-system-costs" style="color: #1B74BB; font-weight: bold;">Solar System Costs</a></p>
      </div>
    </main>
  `

  const rootStart = html.indexOf('<div id="root">')
  const bodyEnd = html.indexOf('</body>', rootStart)
  if (rootStart !== -1 && bodyEnd !== -1) {
    html = html.slice(0, rootStart) + `<div id="root">${routeContent}</div>\n  ` + html.slice(bodyEnd)
  }

  const outputPath = path.join(targetDir, 'index.html')
  fs.writeFileSync(outputPath, html, 'utf8')
})

console.log(`Successfully generated static pre-rendered pages for all ${routes.length} routes in dist/!`)
