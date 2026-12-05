'use client'

import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { navigationGroups } from '@/lib/navigation'

const navLink = 'font-mono text-sm text-[var(--text-muted)] hover:text-white transition-colors'
const menuLink = 'block px-4 py-2 font-mono text-sm text-[var(--text-secondary)] hover:text-white'

export default function Navbar() {
  const [openGroup, setOpenGroup] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)

  function closeGroup(label: string) {
    setOpenGroup(current => current === label ? null : current)
  }

  return (
    <nav aria-label="Main navigation" className="sticky top-0 z-50 bg-[var(--bg-primary)] border-b border-[var(--border)]">
      <div className="max-w-[1200px] mx-auto px-4 flex items-center justify-between h-14">
        <a href="/" className="flex items-center flex-shrink-0">
          <img src="/logo.png" alt="LEMON.WANG" className="h-10 w-auto" />
        </a>

        <div className="hidden md:flex items-center gap-8">
          <a href="/#shelves" className={navLink}>Library</a>
          <a href="/lmt" className={`${navLink} flex items-center gap-1.5`}>
            🍋LMT
            <span aria-hidden="true" className="w-[6px] h-[6px] rounded-full bg-[#22c55e] shrink-0" style={{ animation: 'blink-dot 1.8s ease-in-out infinite' }} />
          </a>

          {navigationGroups.map(({ label, href, links }) => {
            const open = openGroup === label
            const menuId = `nav-${label.toLowerCase()}`
            return (
              <div
                key={label}
                className="relative flex items-center"
                onMouseEnter={() => setOpenGroup(label)}
                onMouseLeave={event => {
                  if (!event.currentTarget.contains(document.activeElement)) closeGroup(label)
                }}
                onBlur={event => {
                  if (!event.currentTarget.contains(event.relatedTarget)) closeGroup(label)
                }}
                onKeyDown={event => {
                  if (open && event.key === 'Escape') {
                    event.currentTarget.querySelector('button')?.focus()
                    closeGroup(label)
                  }
                }}
              >
                <a href={href} className={navLink}>{label}</a>
                <button
                  type="button"
                  aria-label={`${label} links`}
                  aria-expanded={open}
                  aria-controls={menuId}
                  className="flex items-center justify-center w-7 h-8 text-[var(--text-muted)] hover:text-white"
                  onClick={() => setOpenGroup(open ? null : label)}
                >
                  <ChevronDown aria-hidden="true" className="w-3 h-3" />
                </button>
                <div id={menuId} hidden={!open} className="absolute top-full right-0 pt-1 w-56">
                  <ul className="bg-[var(--bg-card)] border border-[var(--border)] rounded-lg py-2 shadow-lg">
                    {links.map(item => (
                      <li key={item.href}><a href={item.href} className={menuLink}>{item.label}</a></li>
                    ))}
                  </ul>
                </div>
              </div>
            )
          })}
        </div>

        <button
          type="button"
          className="md:hidden flex flex-col justify-center items-center w-8 h-8 gap-1.5"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
        >
          <span aria-hidden="true" className={`block w-5 h-0.5 bg-white ${mobileOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span aria-hidden="true" className={`block w-5 h-0.5 bg-white ${mobileOpen ? 'opacity-0' : ''}`} />
          <span aria-hidden="true" className={`block w-5 h-0.5 bg-white ${mobileOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      <div id="mobile-navigation" hidden={!mobileOpen} className="md:hidden border-t border-[var(--border)] px-4 py-3 max-h-[calc(100dvh-3.5rem)] overflow-y-auto">
        <a href="/#shelves" onClick={() => setMobileOpen(false)} className={menuLink}>Library</a>
        <a href="/lmt" className={menuLink}>🍋LMT</a>
        {navigationGroups.map(({ label, href, links }) => (
          <div key={label} className="border-t border-[var(--border)] mt-2 pt-2">
            <a href={href} onClick={() => setMobileOpen(false)} className={`${menuLink} font-bold`}>{label}</a>
            <ul className="pl-4">
              {links.map(item => (
                <li key={item.href}><a href={item.href} className={menuLink}>{item.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
