'use client'

import { useEffect, useState } from 'react'
import QuickLinks from './QuickLinks'

const sections = [
  { id: 'about', label: 'About', icon: (
    <>
      <path fill="#ffbd90" d="M8 1h4v1h2v6h-2v1H8V8H6V2h2Z" />
      <path fill="#80b9df" d="M6 11h8v1h2v2h2v5H2v-5h2v-2h2Z" />
    </>
  ) },
  { id: 'experience', label: 'Experience', icon: (
    <>
      <path d="M6 6V2h8v4" fill="none" strokeWidth="2" />
      <path d="M1 6h18v12H1z" fill="#e19456" />
      <path d="M1 11h18" /><path d="M9 10h2v3H9z" fill="#ffe398" />
    </>
  ) },
  { id: 'projects', label: 'Projects', icon: (
    <>
      <path fill="#f6b94d" d="M1 3h7v2h10v12H1Z" />
      <path fill="#ffda7e" d="M3 8h16l-2 9H1Z" />
    </>
  ) },
  { id: 'education', label: 'Education', icon: (
    <>
      <path d="M5 9v6l5 2 5-2V9Z" fill="#9183d4" />
      <path d="m1 8 9-5 9 5-9 4Z" fill="#b8a4f9" />
      <path d="M18 9v6" /><path d="M17 14h2v3h-2z" fill="#ffce77"/>
    </>
  ) },
]

const links = sections.map(({id, label, icon}) => ({
  id, label, icon, href: id === 'about' ? '/about' : '/#' + id,
}))

export function Navbar({ aboutPage = false }: { aboutPage?: boolean }) {
  const [active, setActive] = useState(aboutPage ? 'about' : 'experience')

  useEffect(() => {
    if (aboutPage) return
    const items = Array.from(document.querySelectorAll('main > section[id]'))
    function update() {
      const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const target = items.find(item => '#' + item.id === window.location.hash)
      let current = items[0]
      for (const item of items) {
        if (item.getBoundingClientRect().top <= 120) current = item
      }
      if (atBottom) {
        current = target && target.getBoundingClientRect().top >= 0 ? target : items[items.length - 1]
      }
      setActive(current.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('hashchange', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('hashchange', update)
      window.removeEventListener('resize', update)
    }
  }, [aboutPage])

  return (
    <aside className="rail">
      <nav aria-label="Main">
        {links.map(({id, label, icon, href}) => (
          <a href={href} key={id} aria-current={active === id ? (aboutPage ? 'page' : 'location') : undefined}>
            <svg viewBox="0 0 20 20" width="22" height="22" stroke="#452940" strokeWidth="1.35" aria-hidden="true">
              {icon}
            </svg>
            {label}
          </a>
        ))}
      </nav>
      <QuickLinks sections={links} />
    </aside>
  )
}
