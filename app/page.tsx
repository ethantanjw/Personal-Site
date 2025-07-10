import { Hero, Section, WorkExperience } from './components'

// Work experience data
const WORK_EXPERIENCE = [
  {
    id: 1,
    title: "Software Engineer",
    company: "Tech Company",
    start: "2023",
    end: "Present",
    link: "https://example.com"
  },
  // Add more work experience entries as needed
]

// Hero data
const HERO_DATA = {
  name: "Ethan",
  brief: "I'm a passionate software engineer with expertise in modern web technologies. I love building innovative solutions and creating exceptional user experiences through clean, efficient code.",
  heroButtons: [
    {
      id: 0,
      text: "Contact and Links",
      type: "contact",
      icon: "+"
    },
    {
      id: 1,
      text: "More About Me",
      type: "about",
      icon: "+"
    }
  ]
}

export default function Page() {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <Hero data={HERO_DATA} />
      
      {/* Work Experience Section */}
      <Section id="work-experience">
        <WorkExperience experiences={WORK_EXPERIENCE} />
      </Section>
    </div>
  )
}
