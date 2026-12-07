import { useParams, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { COMMERCIAL_PAGES_DATA } from '../../data/commercialData'
import CommercialHero from './sections/CommercialHero'
import CommercialSpecs from './sections/CommercialSpecs'
import CommercialProcess from './sections/CommercialProcess'
import CommercialROICalculator from './sections/CommercialROICalculator'
import CommercialFAQ from './sections/CommercialFAQ'

export default function CommercialMain() {
  const { slug } = useParams<{ slug: string }>()

  const pageData = slug ? COMMERCIAL_PAGES_DATA[slug] : null

  // Fallback to 30kW system if slug is invalid or not provided
  if (!pageData) {
    return <Navigate to="/commercial/30kw" replace />
  }

  const seoTitle = `${pageData.title} | SolEarth Energy`
  const seoDescription = pageData.tagline || `Discover our premium ${pageData.title} panel systems designed to reduce business electricity costs and maximize long-term savings.`

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={`https://solearthenergy.com.au/commercial/${slug}`} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:url" content={`https://solearthenergy.com.au/commercial/${slug}`} />
      </Helmet>
      <CommercialHero
        tagline={pageData.tagline}
        heroTitle={pageData.heroTitle}
        savings={pageData.savings}
      />
      <CommercialSpecs
        savings={pageData.savings}
        introTitle={pageData.introTitle}
        introDesc={pageData.introDesc}
        specsTabConfig={pageData.specsTabConfig}
        details={pageData.details}
      />
      <CommercialProcess
        processSteps={pageData.processSteps}
        systemSize={pageData.title}
      />
      <CommercialROICalculator
        comparisonColumns={pageData.comparisonColumns}
        comparisonRows={pageData.comparisonRows}
      />

      <CommercialFAQ trustSection={pageData.trustSection} />
    </div>
  )
}
