import type { ReactNode } from 'react'
import './Section.css'

type Props = {
  id: string
  title: string
  aside?: ReactNode
  children: ReactNode
}

export default function Section({ id, title, aside, children }: Props) {
  return (
    <section id={id} className="section" aria-labelledby={id + '-title'}>
      <div className="section-heading">
        <h2 id={id + '-title'}>{title}</h2>
        {aside}
      </div>
      {children}
    </section>
  )
}
