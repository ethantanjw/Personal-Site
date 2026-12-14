import { HERO_DATA } from './Hero/data'

export default function Footer() {
  return (
    <footer>
      <a className="text-link" href={`mailto:${HERO_DATA.email}`}>{HERO_DATA.email} <span aria-hidden="true">↗</span></a>
      <a className="text-link" href="#home">Back to top ↑</a>
    </footer>
  )
}
