'use client'

import { useEffect, useRef, useState } from 'react'
import { HERO_DATA } from './Hero/data'

type Link = { label: string; href: string }
type Props = { sections: Link[] }

export default function QuickLinks({ sections }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const [query, setQuery] = useState('')
  const [index, setIndex] = useState(0)
  const [mac, setMac] = useState(false)
  const links: Link[] = [
    { label: 'Home', href: '/#home' },
    ...sections,
    { label: 'Email Ethan', href: 'mailto:' + HERO_DATA.email },
    ...HERO_DATA.socials.map(({name,url}) => ({ label: name, href: url })),
  ]
  const results = links.filter(({label}) => label.toLowerCase().includes(query.toLowerCase().trim()))

  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform))
    function handleShortcut(event: KeyboardEvent) {
      if (!(event.ctrlKey || event.metaKey) || event.key.toLowerCase() !== 'k') return
      event.preventDefault()
      const menu = dialog.current!
      if (menu.open) menu.close()
      else if (!document.querySelector('dialog[open]')) menu.showModal()
    }
    window.addEventListener('keydown', handleShortcut)
    return () => window.removeEventListener('keydown', handleShortcut)
  }, [])

  return (
    <>
      <button className="quick-trigger" type="button" onClick={() => dialog.current?.showModal()} aria-haspopup="dialog">
        <svg width="19" height="19" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
          <circle cx="8" cy="8" r="5.7" /><path d="m12 12 6 6"/>
        </svg>
        Quick links <kbd>{mac ? '⌘ K' : 'Ctrl K'}</kbd>
      </button>
      <dialog ref={dialog} className="quick-links" aria-label="Quick links"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close() }}
        onClose={() => { setQuery(''); setIndex(0) }}>
        <div>
          <input autoFocus type="search" placeholder="Find a section or link…" aria-label="Find a section or link"
            value={query} onChange={event => { setQuery(event.target.value); setIndex(0) }}
            onKeyDown={event => {
              if (!results.length) return
              if (event.key === 'Enter') dialog.current?.querySelectorAll('a')[index]?.click()
              if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
                event.preventDefault()
                const next = (index + (event.key === 'ArrowUp' ? -1 : 1) + results.length) % results.length
                setIndex(next)
                dialog.current?.querySelectorAll('a')[next]?.scrollIntoView({block:'nearest'})
              }
            }} />
          <button type="button" className="close" aria-label="Close quick links" onClick={() => dialog.current?.close()}>×</button>
          {results.map(({ label, href }, i) => (
            <a key={href} href={href} target={href.startsWith('https:') ? '_blank' : undefined}
              rel="noopener noreferrer" data-active={i === index} onFocus={() => setIndex(i)}
              onMouseEnter={() => setIndex(i)} onClick={() => dialog.current?.close()}>
              {label} <span aria-hidden="true">{href.startsWith('/') ? '↵' : '↗'}</span>
            </a>
          ))}
          {!results.length && <p>No matching links</p>}
        </div>
      </dialog>
    </>
  )
}
