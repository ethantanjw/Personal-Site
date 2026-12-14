import Image from 'next/image'
import { Hero, Projects, Section, WorkExperience } from './components'
import { Navbar } from './components/nav'
import Footer from './components/footer'
import { HERO_DATA } from './components/Hero/data'

export default function Page() {
  return (
    <>
      <a className="skip" href="#experience">Skip to experience</a>
      <Hero />
      <div className="layout wrap">
        <Navbar />
        <main>
          <Section id="experience" title="Experience">
            <WorkExperience />
          </Section>
          <Section id="projects" title="Projects" aside={
            <a className="text-link" href={HERO_DATA.github} target="_blank" rel="noopener noreferrer">
              View GitHub <span aria-hidden="true">↗</span>
            </a>
          }>
            <Projects />
          </Section>
          <Section id="education" title="Education">
            <div className="school">
              <Image className="cmu-logo" src="/companies/cmu.png" alt="" width={92} height={92} unoptimized />
              <div>
                <h3>Carnegie Mellon University</h3>
                <p>Artificial Intelligence · School of Computer Science</p>
              </div>
              <span className="dates">2022 – 2026</span>
            </div>
          </Section>
          <Footer />
        </main>
      </div>
    </>
  )
}
