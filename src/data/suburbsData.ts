export interface SuburbData {
  slug: string
  name: string
  postcode: string
  region: string
  metaTitle: string
  metaDescription: string
  focusKeyword: string
  heroTitle: string
  heroSubtitle: string
  heroBadge: string
  introTitle: string
  introDesc: string
  addressDetails: string
  keyFeatures: {
    title: string
    desc: string
  }[]
  localRebateInfo: {
    title: string
    desc: string
    highlight: string
  }
  popularPackages: {
    size: string
    panels: string
    bestFor: string
    estSavings: string
  }[]
  faqs: {
    question: string
    answer: string
  }[]
}

export const SUBURBS_DATA: Record<string, SuburbData> = {
  "norwest": {
    slug: "norwest",
    name: "Norwest",
    postcode: "2153",
    region: "The Hills District, Sydney NSW",
    metaTitle: "Solar Battery Installation Norwest NSW | SolEarth Energy",
    metaDescription: "Looking for solar battery installation in Norwest NSW? SolEarth Energy's head office is at Suite 20, 1 Maitland Place, Norwest. 5.0-star rated CEC approved solar & battery installer.",
    focusKeyword: "solar battery installation norwest nsw",
    heroTitle: "Solar Battery Installation & Solar Panels in Norwest NSW",
    heroSubtitle: "Your Norwest-Headquartered CEC-Approved Solar & Battery Specialists. Located at Suite 20, 1 Maitland Place, Norwest NSW 2153.",
    heroBadge: "Local Norwest Head Office • 5.0 Rated",
    introTitle: "Why Norwest Homes & Businesses Choose SolEarth Energy",
    introDesc: "Based right here in Norwest Business Park, SolEarth Energy is the premier Clean Energy Council (CEC) Approved Solar Retailer for Norwest and surrounding Hills suburbs. We specialise in premium solar panel installations, high-capacity hybrid battery storage, and commercial solar energy solutions tailored to local Endeavour Energy grid requirements.",
    addressDetails: "Head Office: Suite 20/1 Maitland Pl, Norwest NSW 2153",
    keyFeatures: [
      {
        title: "Norwest Local Presence",
        desc: "Our engineering and customer support teams are physically based at 1 Maitland Place, Norwest. Fast on-site assessments and dedicated local support."
      },
      {
        title: "NSW Battery Rebate Specialists",
        desc: "Save up to $1,600 to $2,400 on home battery storage under the NSW Peak Demand Reduction Scheme (PDRS). We handle all rebate paperwork upfront."
      },
      {
        title: "CEC Accredited Electricians",
        desc: "All installations are carried out by fully certified, CEC-accredited solar electricians adhering to AS/NZS 5033 and AS/NZS 4777 standards."
      },
      {
        title: "25–30 Year Performance Warranties",
        desc: "Tier-1 N-Type solar panels, Bloomberg NEF Tier-1 rated hardware, and 10-year comprehensive workmanship guarantees."
      }
    ],
    localRebateInfo: {
      title: "NSW Battery Rebate & Federal STC Discounts in Norwest",
      desc: "Norwest homeowners connected to the Endeavour Energy network can claim both Federal STC discounts (up to $2,500 off solar) and the NSW Government Battery Incentive (up to $2,400 off battery installation). SolEarth Energy applies these savings directly to your quote.",
      highlight: "Up to $4,500+ in combined government incentives available for Norwest residents."
    },
    popularPackages: [
      {
        size: "6.6kW System + 10kWh Battery",
        panels: "15-16 x 440W-475W N-Type Tier-1 Panels",
        bestFor: "Typical Norwest residential home with $500–$800 quarterly power bills",
        estSavings: "$1,800 – $2,400 / year"
      },
      {
        size: "10.3kW System + 13.5kWh Battery",
        panels: "23-24 x 440W-475W N-Type Panels",
        bestFor: "Large family homes with ducted air-conditioning, swimming pool or EV",
        estSavings: "$2,800 – $3,800 / year"
      },
      {
        size: "13.2kW – 20kW Hybrid System",
        panels: "30-45 x High-Efficiency Panels",
        bestFor: "High-consumption residences, multi-generational homes & home offices",
        estSavings: "$3,800 – $5,200+ / year"
      }
    ],
    faqs: [
      {
        question: "How much does solar battery installation cost in Norwest NSW?",
        answer: "A standard 10kWh to 13.5kWh quality battery storage system (such as Sungrow, Tesla Powerwall, Anker SOLIX, or FoxESS) typically costs between $6,500 and $11,500 fully installed in Norwest, after factoring in the NSW Peak Demand Reduction Scheme (PDRS) battery incentive of up to $2,400."
      },
      {
        question: "Can I install solar panels in Norwest if I have a multi-storey or tile roof?",
        answer: "Yes. SolEarth Energy specialises in tile, Colorbond, flat Klip-Lok, and multi-storey roof installations across Norwest and Bella Vista. We perform comprehensive engineering surveys to ensure safe bracket mounting and watertight roof flashing."
      },
      {
        question: "Where is the SolEarth Energy office located in Norwest?",
        answer: "Our head office is located at Suite 20, 1 Maitland Place, Norwest NSW 2153. You are welcome to visit us or call +61 435 359 431 for a consultation."
      }
    ]
  },
  "castle-hill": {
    slug: "castle-hill",
    name: "Castle Hill",
    postcode: "2154",
    region: "The Hills District, Sydney NSW",
    metaTitle: "Solar Panels & Battery Installation Castle Hill | SolEarth Energy",
    metaDescription: "Looking for top-rated solar installers in Castle Hill? SolEarth Energy delivers CEC-approved solar panel systems & battery installations across Castle Hill NSW.",
    focusKeyword: "solar panels castle hill",
    heroTitle: "Solar Panels & Solar Battery Installation in Castle Hill NSW",
    heroSubtitle: "Save up to 80% on power bills with Castle Hill's trusted Clean Energy Council Approved Solar Retailer.",
    heroBadge: "Serving Castle Hill 2154 • 5.0 Google Rating",
    introTitle: "Top-Rated Solar Panel & Battery Specialists in Castle Hill",
    introDesc: "Castle Hill homeowners face some of the highest residential electricity bills in Sydney due to spacious multi-level homes, ducted cooling and heating, and backyard pools. SolEarth Energy designs custom solar and battery installations that generate maximum power throughout the day and store free solar energy for evening consumption.",
    addressDetails: "Serving Castle Hill NSW 2154 from our nearby Norwest office (1 Maitland Pl)",
    keyFeatures: [
      {
        title: "Engineered for Castle Hill Homes",
        desc: "Custom multi-split array designs to capture morning, midday, and late afternoon sunlight across complex Castle Hill rooflines."
      },
      {
        title: "Peak Demand Battery Savings",
        desc: "Eliminate evening peak grid electricity rates (45c–60c/kWh) by storing your excess solar power in a hybrid home battery."
      },
      {
        title: "CEC Accredited Installers",
        desc: "Licensed Australian solar electricians ensuring 100% compliance with local Endeavour Energy grid connection standards."
      },
      {
        title: "10-Year Workmanship Guarantee",
        desc: "Complete peace of mind with 25-year panel performance warranties and local Hills District aftercare."
      }
    ],
    localRebateInfo: {
      title: "Government Solar & Battery Incentives in Castle Hill",
      desc: "Eligible Castle Hill households can access Federal STC discounts on solar panels and the NSW Government Battery Incentive of up to $2,400. Combine both to minimise your upfront investment.",
      highlight: "Claim up to $2,400 off your battery storage installation in Castle Hill today."
    },
    popularPackages: [
      {
        size: "6.6kW Premium Solar Package",
        panels: "15 x Tier-1 Monocrystalline N-Type Panels",
        bestFor: "Castle Hill homes with low-to-medium daytime consumption",
        estSavings: "$1,400 – $1,900 / year"
      },
      {
        size: "10.3kW Solar + 10kWh Battery System",
        panels: "23 x High-Output 450W Panels",
        bestFor: "Spacious 4-5 bedroom homes with high evening electricity usage",
        estSavings: "$2,600 – $3,600 / year"
      },
      {
        size: "13.2kW Solar + 15kWh Hybrid Battery",
        panels: "30 x Tier-1 Panels + Hybrid Inverter",
        bestFor: "Homes with air conditioning, heated pools, and electric vehicle charging",
        estSavings: "$3,600 – $4,800+ / year"
      }
    ],
    faqs: [
      {
        question: "Why are solar panels so popular in Castle Hill?",
        answer: "Castle Hill experiences over 230 sunny days per year. With generous roof surface areas on freestanding homes, solar systems frequently achieve payback in just 2.5 to 3.5 years while protecting families from spiraling grid power tariffs."
      },
      {
        question: "Can I get the NSW battery rebate in Castle Hill?",
        answer: "Yes, Castle Hill residents connected to the NSW electricity grid qualify for the NSW Peak Demand Reduction Scheme (PDRS) battery rebate, which provides up to $1,600 to $2,400 off an approved battery installation."
      },
      {
        question: "How long does a solar installation take in Castle Hill?",
        answer: "Most residential rooftop installations in Castle Hill are completed in just 1 business day by our accredited CEC team, followed by smart meter configuration and grid connection."
      }
    ]
  },
  "baulkham-hills": {
    slug: "baulkham-hills",
    name: "Baulkham Hills",
    postcode: "2153",
    region: "The Hills District, Sydney NSW",
    metaTitle: "Solar Installer Baulkham Hills NSW | SolEarth Energy",
    metaDescription: "Reliable, CEC-accredited solar panel and battery storage installations in Baulkham Hills NSW. Call SolEarth Energy at 0435 359 431 for a free quote.",
    focusKeyword: "solar installer baulkham hills",
    heroTitle: "Solar Panels & Battery Installers in Baulkham Hills NSW",
    heroSubtitle: "Premium solar panel installations and hybrid battery systems for Baulkham Hills families and businesses.",
    heroBadge: "Baulkham Hills 2153 • CEC Approved Retailer",
    introTitle: "High-Efficiency Solar Systems for Baulkham Hills Rooftops",
    introDesc: "Located right on the border of Baulkham Hills, SolEarth Energy has installed hundreds of reliable solar and battery systems across the 2153 postcode. From established brick veneer homes with tile roofs to modern renovations, our custom solar solutions deliver maximum self-consumption and immediate bill reduction.",
    addressDetails: "Local Hills District office located adjacent to Baulkham Hills in Norwest (1 Maitland Pl)",
    keyFeatures: [
      {
        title: "Immediate Hills District Response",
        desc: "Being minutes away means fast quoting, same-week site assessments, and rapid local technical service."
      },
      {
        title: "Optimised Shading Technology",
        desc: "We use micro-inverters or advanced DC optimisers where trees or neighbouring two-storey homes cast partial shade."
      },
      {
        title: "Endeavour Energy Compliant",
        desc: "We manage all DNSP approvals and grid connection paperwork for smooth, hassle-free solar activation."
      },
      {
        title: "Zero Upfront Finance Options",
        desc: "Flexible green loan financing options available so your power savings can offset repayments from day one."
      }
    ],
    localRebateInfo: {
      title: "Rebates for Baulkham Hills Residents",
      desc: "Receive federal STC incentives calculated directly at point of sale plus the NSW battery rebate of up to $2,400 for eligible hybrid battery storage systems.",
      highlight: "Save up to $2,400 on home battery storage under the NSW PDRS scheme."
    },
    popularPackages: [
      {
        size: "6.6kW Tier-1 Solar System",
        panels: "15 x 440W Jinko/Trina Solar Panels",
        bestFor: "3-4 bedroom Baulkham Hills family homes",
        estSavings: "$1,300 – $1,800 / year"
      },
      {
        size: "10.3kW Solar + Battery Ready",
        panels: "23 x 450W High-Efficiency Panels",
        bestFor: "Homes planning to add an electric vehicle or battery in future",
        estSavings: "$2,200 – $3,000 / year"
      },
      {
        size: "10.3kW Solar + 10kWh Sungrow/Anker Battery",
        panels: "23 x Panels + Hybrid Inverter & Battery",
        bestFor: "Near-total energy independence with 24/7 solar power",
        estSavings: "$2,800 – $3,700 / year"
      }
    ],
    faqs: [
      {
        question: "How do I know what size solar system I need in Baulkham Hills?",
        answer: "A quick review of your quarterly electricity bill helps us determine your daily kWh consumption. Most Baulkham Hills homes consume 18–30 kWh daily, making a 6.6kW to 10.3kW solar system ideal."
      },
      {
        question: "Does SolEarth Energy provide battery backup for blackouts?",
        answer: "Yes. Our hybrid battery systems feature Emergency Power Supply (EPS) blackout protection, keeping your fridge, lights, Wi-Fi, and essential circuits running during grid outages."
      }
    ]
  },
  "kellyville": {
    slug: "kellyville",
    name: "Kellyville",
    postcode: "2155",
    region: "The Hills District, Sydney NSW",
    metaTitle: "Solar Installer Kellyville & North Kellyville NSW | SolEarth Energy",
    metaDescription: "Top solar panel and battery installation services in Kellyville and North Kellyville NSW. CEC approved solar retailer with 5.0-star customer ratings.",
    focusKeyword: "solar installer kellyville",
    heroTitle: "Solar Panels & Battery Storage in Kellyville NSW",
    heroSubtitle: "Engineered for high-consumption modern Kellyville homes. Premium solar systems with battery storage and EV charging.",
    heroBadge: "Kellyville & North Kellyville 2155 • 5.0 Star Rated",
    introTitle: "Smart Solar & Battery Power for Modern Kellyville Living",
    introDesc: "Kellyville and North Kellyville feature some of Sydney's largest modern homes, often equipped with powerful multi-zone ducted air conditioning, induction cooktops, swimming pools, and electric vehicle chargers. SolEarth Energy designs robust 10kW to 20kW solar systems and high-output battery solutions to handle these substantial energy loads.",
    addressDetails: "Serving Kellyville NSW 2155 from our Norwest office (1 Maitland Pl)",
    keyFeatures: [
      {
        title: "High-Capacity Systems",
        desc: "10.3kW, 13.2kW, and 20kW systems tailored to large Kellyville roof spaces and high daily electricity demands."
      },
      {
        title: "EV Charger Integration",
        desc: "Pair your solar array with smart level 2 EV fast-chargers to drive on 100% free sunshine."
      },
      {
        title: "Blackout Backup Ready",
        desc: "Keep your critical household circuits powered during unexpected grid outages with automatic battery switchover."
      },
      {
        title: "App-Based Monitoring",
        desc: "Track your production, consumption, battery level, and grid export in real time from your smartphone."
      }
    ],
    localRebateInfo: {
      title: "Kellyville Solar Incentives & Battery Rebates",
      desc: "Federal Small-scale Technology Certificates (STCs) provide an upfront discount of several thousand dollars, and the NSW Peak Demand Reduction Scheme provides up to $2,400 for battery installation.",
      highlight: "Maximise your savings with combined federal and NSW state incentives."
    },
    popularPackages: [
      {
        size: "10.3kW High-Yield Solar System",
        panels: "23 x 450W Tier-1 Panels",
        bestFor: "4-5 bedroom Kellyville home with daily air conditioning usage",
        estSavings: "$2,400 – $3,200 / year"
      },
      {
        size: "13.2kW Solar + 15kWh Hybrid Battery",
        panels: "30 x 440W-475W Panels",
        bestFor: "Homes with swimming pool heat pumps and electric vehicle charging",
        estSavings: "$3,600 – $4,600 / year"
      }
    ],
    faqs: [
      {
        question: "Can I install solar on a Colorbond roof in Kellyville?",
        answer: "Absolutely. Colorbond roofs are fantastic for solar installation. We use non-penetrating or engineered clamp brackets with high-grade rubber seals, ensuring zero leaks and maintaining roof warranties."
      },
      {
        question: "Is a battery worth it for a large home in Kellyville?",
        answer: "Yes, especially with the current NSW Battery Rebate (up to $2,400). Because large families use substantial power between 5 PM and 10 PM when grid prices are highest, a battery can eliminate up to 90% of your peak-rate power purchases."
      }
    ]
  },
  "rouse-hill": {
    slug: "rouse-hill",
    name: "Rouse Hill",
    postcode: "2155",
    region: "The Hills District, Sydney NSW",
    metaTitle: "Solar Installer Rouse Hill NSW | SolEarth Energy",
    metaDescription: "Premium solar panel installations and hybrid battery storage in Rouse Hill NSW. Local CEC-accredited solar engineers. Get your free assessment today.",
    focusKeyword: "solar installer rouse hill",
    heroTitle: "Solar Energy & Battery Installation in Rouse Hill NSW",
    heroSubtitle: "Harness clean solar energy and cut your electricity bills with Rouse Hill's premier solar installer.",
    heroBadge: "Serving Rouse Hill 2155 • Clean Energy Council Approved",
    introTitle: "Sustainable Solar Power for Rouse Hill Properties",
    introDesc: "With fantastic solar exposure across Rouse Hill, rooftop solar panels are one of the most reliable and profitable home improvements available. SolEarth Energy supplies and installs industry-leading Tier-1 solar systems engineered for long-term Australian durability.",
    addressDetails: "Serving Rouse Hill NSW 2155 from our nearby Norwest head office",
    keyFeatures: [
      {
        title: "All-Black Aesthetic Panels",
        desc: "Sleek all-black solar panels that enhance the visual curb appeal of contemporary Rouse Hill architecture."
      },
      {
        title: "Smart Hybrid Inverters",
        desc: "Future-ready hybrid inverters from GoodWe, Sungrow, Growatt, and Solis with direct battery expandability."
      },
      {
        title: "Comprehensive Warranties",
        desc: "25–30 year panel performance warranty and 10-year comprehensive inverter and installation warranty."
      },
      {
        title: "Fast Local Turnaround",
        desc: "Most systems are designed, approved, and fully installed within 10 to 14 business days."
      }
    ],
    localRebateInfo: {
      title: "Rouse Hill Solar Rebate Availability",
      desc: "Take advantage of Federal STC incentives and NSW battery rebates up to $2,400. SolEarth Energy handles all accreditation and rebate deductions upfront.",
      highlight: "Save up to $2,400 on qualifying home battery systems in Rouse Hill."
    },
    popularPackages: [
      {
        size: "6.6kW Rooftop Solar System",
        panels: "15 x 440W Tier-1 Panels",
        bestFor: "Moderate energy users looking for fast 3-year payback",
        estSavings: "$1,300 – $1,800 / year"
      },
      {
        size: "10.3kW Solar + 10kWh Battery System",
        panels: "23 x 450W Panels + 10kWh Battery",
        bestFor: "Active households looking to eliminate high evening power bills",
        estSavings: "$2,500 – $3,500 / year"
      }
    ],
    faqs: [
      {
        question: "How long does the solar rebate last in NSW?",
        answer: "The Federal STC solar rebate reduces slightly on January 1st each year until phasing out completely by 2030. The NSW Battery Rebate (PDRS) is currently active. Installing earlier locks in the highest incentive amount."
      },
      {
        question: "Do solar panels work on cloudy or rainy days in Rouse Hill?",
        answer: "Yes, modern N-Type monocrystalline panels still produce 20% to 40% of their peak capacity on overcast days using ambient diffused light."
      }
    ]
  },
  "hills-district": {
    slug: "hills-district",
    name: "The Hills District",
    postcode: "2153 - 2155",
    region: "North West Sydney NSW",
    metaTitle: "Best Solar Installers Hills District Sydney | SolEarth Energy",
    metaDescription: "Rated 5.0 stars, SolEarth Energy is the best solar installer in the Hills District Sydney. CEC approved solar panel, battery storage & EV charger installations.",
    focusKeyword: "solar installers hills district",
    heroTitle: "Best Solar Installers in The Hills District Sydney",
    heroSubtitle: "Headquartered in Norwest. Rated 5.0 Stars by Hills District Homeowners for Premium Solar, Battery Storage & EV Charging.",
    heroBadge: "Rated 5.0 on Google • The Hills District Local",
    introTitle: "The Hills District's Premier Clean Energy Partner",
    introDesc: "When looking for the best solar installer in the Hills District, you need an established local team with genuine technical expertise, CEC accreditation, and physical offices in the region. Headquartered at Suite 20, 1 Maitland Place in Norwest, SolEarth Energy provides premium solar installations across Castle Hill, Baulkham Hills, Kellyville, Rouse Hill, Bella Vista, Beaumont Hills, Glenhaven, and Dural.",
    addressDetails: "Central Hills Office: Suite 20/1 Maitland Pl, Norwest NSW 2153",
    keyFeatures: [
      {
        title: "5.0-Star Google Customer Rating",
        desc: "Over 35 verified 5-star customer reviews from real homeowners across The Hills District who trust our craftsmanship."
      },
      {
        title: "Clean Energy Council Approved",
        desc: "Approved Solar Retailer adhering to the highest consumer protection code of conduct in Australia."
      },
      {
        title: "Complete Energy Ecosystem",
        desc: "Rooftop solar, hybrid battery storage, smart electric vehicle chargers, and commercial systems all under one roof."
      },
      {
        title: "Local Norwest Engineering Team",
        desc: "No third-party subcontractors or generic call centres. Speak directly with experienced solar engineers."
      }
    ],
    localRebateInfo: {
      title: "Hills District Solar & Battery Rebates",
      desc: "All suburbs across The Hills District qualify for Federal STC solar discounts and the NSW Peak Demand Reduction Scheme (PDRS) battery rebate of up to $2,400.",
      highlight: "Save thousands on your transition to clean, independent solar energy."
    },
    popularPackages: [
      {
        size: "6.6kW Standard Package",
        panels: "15 x Tier-1 Monocrystalline Panels",
        bestFor: "Homes starting their solar journey with high daytime consumption",
        estSavings: "$1,400 – $1,900 / year"
      },
      {
        size: "10.3kW + 10kWh Battery Storage",
        panels: "23 x Tier-1 Panels + Hybrid Inverter",
        bestFor: "The most popular package for 4-5 bedroom Hills District homes",
        estSavings: "$2,700 – $3,700 / year"
      },
      {
        size: "13.2kW – 20kW High Output + Multi-Battery",
        panels: "30-45 x Tier-1 Panels + 15–20kWh Battery",
        bestFor: "Large suburban acreage, multi-dwelling homes, and prestige estates",
        estSavings: "$4,000 – $5,500+ / year"
      }
    ],
    faqs: [
      {
        question: "Who is the best solar installer in the Hills District Sydney?",
        answer: "SolEarth Energy is rated 5.0 stars and is headquartered locally at Suite 20, 1 Maitland Place in Norwest. We are a CEC Approved Solar Retailer providing end-to-end solar panel installations, hybrid battery storage, and lifetime local support."
      },
      {
        question: "How do I claim the NSW battery rebate in the Hills District?",
        answer: "As an accredited solar installer under the NSW Peak Demand Reduction Scheme (PDRS), SolEarth Energy applies the rebate of up to $2,400 directly as an upfront discount on your installation quote."
      },
      {
        question: "What solar brands does SolEarth Energy install in the Hills District?",
        answer: "We install only Tier-1 panels including Jinko Solar, Trina Solar, Longi, Canadian Solar, and AIKO, along with top-tier inverters and batteries from Sungrow, GoodWe, Tesla, Growatt, Anker SOLIX, Sigenergy, and FoxESS."
      }
    ]
  }
}

