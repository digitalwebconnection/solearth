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
      </Helmet>
      <ProjectsHero />
      <ProjectsStats />
      <ProjectsGrid />
      <ProjectsProcess />
    </>
  )
}
