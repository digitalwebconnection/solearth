import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Helmet } from 'react-helmet-async'
import ContactHero from './ContactHero'
import ContactServices from './ContactServices'
import ContactFormSection from './ContactFormSection'

export default function ContactMain() {
  const [searchParams] = useSearchParams()
  const subjectParam = searchParams.get('subject')
  const [selectedSubject, setSelectedSubject] = useState('Residential Solar')

  useEffect(() => {
    if (subjectParam) {
      setSelectedSubject(subjectParam)
    }
  }, [subjectParam])

  return (
    <>
      <Helmet>
        <title>Contact Us | Get a Free Solar Quote | SolEarth Energy</title>
        <meta name="description" content="Get in touch with SolEarth Energy today. Request a free assessment, ask questions about solar panels and battery storage, or speak to a CEC-accredited solar engineer." />
        <link rel="canonical" href="https://solearthenergy.com.au/contact" />
        <meta property="og:title" content="Contact Us | Get a Free Solar Quote | SolEarth Energy" />
        <meta property="og:description" content="Get in touch with SolEarth Energy today. Request a free assessment, ask questions about solar panels and battery storage, or speak to a CEC-accredited solar engineer." />
        <meta property="og:url" content="https://solearthenergy.com.au/contact" />
      </Helmet>
      <ContactHero />
      <ContactServices onSelectService={setSelectedSubject} selectedSubject={selectedSubject} />
      <ContactFormSection selectedSubject={selectedSubject} setSelectedSubject={setSelectedSubject} />
    </>
  )
}

