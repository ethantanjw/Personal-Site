import About from '../components/About/About'
import { Navbar } from '../components/nav'
import { ThemeToggle } from '../components/theme-toggle'
import Footer from '../components/footer'

export const metadata = { title: 'About Ethan Tan' }

export default function AboutPage() {
  return (
    <>
      <header className="about-bar">
        <div className="wrap">
          <a className="text-link" href="/">← Back to home</a>
        </div>
        <ThemeToggle />
      </header>
      <div className="layout wrap">
        <Navbar aboutPage />
        <main className="about-page">
          <h1>About me</h1>
          <About />
          <Footer />
        </main>
      </div>
    </>
  )
}
