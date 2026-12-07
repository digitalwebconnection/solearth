import { useParams, Navigate } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import { SERVICES_PAGES_DATA } from '../../data/servicesData'
import ServiceHero from './sections/ServiceHero'
import ServiceContent from './sections/ServiceContent'
import ServiceDifference from './sections/ServiceDifference'
import ServiceProcess from './sections/ServiceProcess'


export default function ServiceMain() {
  const { slug } = useParams<{ slug: string }>()

  const pageData = slug ? SERVICES_PAGES_DATA[slug] : null

  // Fallback to installation page if slug is invalid or not provided
  if (!pageData) {
    return <Navigate to="/services/installation" replace />
  }

  const seoTitle = `${pageData.title} | SolEarth Energy`
  const seoDescription = pageData.heroSubtitle || `Professional ${pageData.title} to improve solar efficiency, safety, and energy generation for your property.`

  return (
    <div className="flex flex-col min-h-screen">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <link rel="canonical" href={`https://solearthenergy.com.au/services/${slug}`} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:url" content={`https://solearthenergy.com.au/services/${slug}`} />
      </Helmet>
      <ServiceHero
        title={pageData.title}
        heroSubtitle={pageData.heroSubtitle}
        heroImage={pageData.heroImage}
      />
      <ServiceContent
        introTitle={pageData.introTitle}
        introDesc={pageData.introDesc}
        features={pageData.features}
      />
      <ServiceDifference
        difference={pageData.difference}
      />
      <ServiceProcess
        processSteps={pageData.processSteps}
      />
  
    </div>
  )
}
