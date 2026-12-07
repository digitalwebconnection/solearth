import { Helmet } from 'react-helmet-async'
import ProjectsHero from './ProjectsHero'
import ProjectsStats from './ProjectsStats'
import ProjectsGrid from './ProjectsGrid'
import ProjectsProcess from './ProjectsProcess'


export default function ProjectsMain() {
  return (
    <>
      <Helmet>
        <title>Our Projects | Solar Panel System Showcases | SolEarth Energy</title>
        <meta name="description" content="Explore our project portfolio showing premium residential, commercial, and off-grid solar panel and battery installations across Australia." />
        <link rel="canonical" href="https://solearthenergy.com.au/projects" />
        <meta property="og:title" content="Our Projects | Solar Panel System Showcases | SolEarth Energy" />
        <meta property="og:description" content="Explore our project portfolio showing premium residential, commercial, and off-grid solar panel and battery installations across Australia." />
        <meta property="og:url" content="https://solearthenergy.com.au/projects" />
      </Helmet>
      <ProjectsHero />
      <ProjectsStats />
      <ProjectsGrid />
      <ProjectsProcess />
    </>
  )
}
