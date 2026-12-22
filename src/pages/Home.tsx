import { FoundationIntroduction } from '../components/FoundationIntroduction'
import { GetInvolvedCTA } from '../components/GetInvolvedCTA'
import { Hero } from '../components/Hero'
import { MissionVision } from '../components/MissionVision'
import { PhotographicStatement } from '../components/PhotographicStatement'
import { PillarsAccordion } from '../components/PillarsAccordion'
import { ProjectShowcase } from '../components/ProjectShowcase'

export default function Home() {
  return (
    <>
      <Hero />
      <FoundationIntroduction />
      <MissionVision />
      <PillarsAccordion />
      <PhotographicStatement />
      <ProjectShowcase />
      <GetInvolvedCTA />
    </>
  )
}
