import { Hero, Section, WorkExperience, WORK_EXPERIENCE, HERO_DATA } from './components'

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Name in top left corner for desktop only */}
      <div className="fixed top-6 left-6 z-40 md:block hidden">
        <h2 className="text-3xl font-bold text-gray-900 tracking-tight">
          Ethan Tan
        </h2>
      </div>
      {/* Hero Section */}
      <Hero data={HERO_DATA} />
      
      {/* About Section */}
      {/* <Section id="about">
        <About content={ABOUT_DATA} />
      </Section> */}
      
      {/* Experience Section */}
      <Section id="experience">
        <WorkExperience experiences={WORK_EXPERIENCE} />
      </Section>
    </div>
  )
}
