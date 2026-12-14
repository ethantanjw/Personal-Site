import Image from 'next/image'
import { HERO_DATA } from './data'
import { ThemeToggle } from '../theme-toggle'
import './Hero.css'

// Hand-lettered on a ten-pixel grid. Keep the name as real heading text as well.
function Name() {
  return (
    <h1>
      <span className="sr-only">{HERO_DATA.name}</span>
      <svg className="lettering" viewBox="0 0 65 10" fill="currentColor" aria-hidden="true">
        <path d="M0 0h7v2H2v2h4v2H2v2h5v2H0Z"/>
        <path d="M10 1h2v2h2v2h-2v3h2v2h-3V9h-1V5H8V3h2Z"/>
        <path d="M15 0h2v3h4v1h1v6h-2V5h-3v5h-2Z"/>
        <path fillRule="evenodd" d="M24 3h5v1h1v6h-6V9h-1V7h1V6h4V5h-4Zm1 4v1.5h3V7Z"/>
        <path id="letter-n" d="M31 3h6v1h1v6h-2V5h-3v5h-2Z"/>
        <path d="M42 0h8v2h-3v8h-2V2h-3Z"/>
        <path fillRule="evenodd" d="M51 3h5v1h1v6h-6V9h-1V7h1V6h4V5h-4Zm1 4v1.5h3V7Z"/>
        <use href="#letter-n" x="27"/>
      </svg>
    </h1>
  )
}

export default function Hero() {
  return (
    <header className="hero">
      <ThemeToggle />
      <div className="wrap hero-content">
        <Image src="/ethan-portrait-white.png" alt="Illustrated portrait of Ethan Tan"
          className="hero-portrait" width={1122} height={1402}
          sizes="(max-width: 640px) 176px, 280px" priority quality={90} />
        <div>
          <p className="greeting">Hey, I’m</p>
          <Name />
          <p className="headline">Software Engineer</p>
          <p className="intro">
            I’m a software engineer and recent graduate from Carnegie Mellon with a bachelor’s
            degree in Artificial Intelligence. Currently working on building tools for ML safety
            evaluations at Google. Lately, I’ve been interested in inference optimization,
            distributed systems, and mechanistic interpretability. <a href="/about">Learn more <span aria-hidden="true">→</span></a>
          </p>
          <div className="contact">
            <a className="mail" href={`mailto:${HERO_DATA.email}`}>
              <svg width="20" height="18" viewBox="0 0 20 16" fill="currentColor" aria-hidden="true">
                <path fillRule="evenodd" d="M0 1h20v14H0Zm2 2v10h16V3Z" />
                <path d="M2 3h2v2H2zm2 2h3v2H4zm3 2h6v2H7zm6-2h3v2h-3zm3-2h2v2h-2z"/>
              </svg>
              Get in touch
            </a>
            {HERO_DATA.socials.map(({name, url, icon}) => (
              <a className="social" key={name} href={url} aria-label={name} title={name} target="_blank" rel="noopener noreferrer">
                <Image src={icon} alt="" width={27} height={27} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}
