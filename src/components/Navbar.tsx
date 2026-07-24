import { useState, useEffect, useRef } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useApp } from '../store'
import { T, type Lang } from '../translations'

const LANG_FULL: Record<Lang, string> = { en: 'English', am: 'አማርኛ', or: 'Oromiffaa' }

export default function Navbar() {
  const { lang, setLang, content, isAdmin } = useApp()
  const tr = T[lang]
  const location = useLocation()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [langOpen, setLangOpen] = useState(false)
  const langRef = useRef<HTMLDivElement>(null)

  const isHome = location.pathname === '/'

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (langRef.current && !langRef.current.contains(e.target as Node)) setLangOpen(false)
    }
    document.addEventListener('mousedown', onClick)
    return () => document.removeEventListener('mousedown', onClick)
  }, [])

  const navLinks = [
    { label: tr.nav_home, to: '/' },
    { label: tr.nav_menu, to: '/menu' },
    { label: tr.nav_about, to: '/about' },
    { label: tr.nav_gallery, to: '/gallery' },
    { label: tr.nav_contact, to: '/contact' },
  ]

  const darkBg = !isHome || scrolled || mobileOpen
  const bg = darkBg ? 'bg-[#1A0E07]/97 shadow-lg backdrop-blur-md' : 'bg-transparent'

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${bg}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-[#C17A38] flex items-center justify-center flex-shrink-0">
              <span className="text-white text-sm font-display font-bold">AT</span>
            </div>
            <span className="font-display font-semibold text-lg text-white leading-none">
              {content.restaurantName}
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-7">
            {navLinks.map(({ label, to }) => (
              <Link
                key={to}
                to={to}
                className={`text-sm font-medium transition-colors ${
                  location.pathname === to
                    ? 'text-[#C17A38]'
                    : 'text-white/80 hover:text-[#C17A38]'
                }`}
              >
                {label}
              </Link>
            ))}
          </div>

          {/* Right controls */}
          <div className="hidden md:flex items-center gap-3">
            {/* Language */}
            <div ref={langRef} className="relative">
              <button
                onClick={() => setLangOpen(v => !v)}
                className="text-white/70 hover:text-white text-sm font-medium flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/20 hover:border-white/40 transition-all"
              >
                {tr.lang_label}
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><polyline points="6 9 12 15 18 9" /></svg>
              </button>
              {langOpen && (
                <div className="absolute right-0 top-full mt-2 bg-[#1A0E07] border border-white/10 rounded-xl overflow-hidden shadow-2xl min-w-[130px]">
                  {(['en', 'am', 'or'] as Lang[]).map(l => (
                    <button key={l} onClick={() => { setLang(l); setLangOpen(false) }}
                      className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-white/10 ${lang === l ? 'text-[#C17A38] font-medium' : 'text-white/80'}`}>
                      {LANG_FULL[l]}
                    </button>
                  ))}
                </div>
              )}
            </div>
            {isAdmin && (
              <Link to="/admin"
                className="bg-[#C17A38]/20 hover:bg-[#C17A38]/30 border border-[#C17A38]/40 text-[#C17A38] text-sm font-medium px-4 py-2 rounded-full transition-all">
                Admin
              </Link>
            )}
            {!isAdmin && (
              <Link to="/admin"
                className="text-white/40 hover:text-white/60 text-xs transition-colors">
                Staff
              </Link>
            )}
          </div>

          {/* Mobile controls */}
          <div className="flex md:hidden items-center gap-3">
            <button onClick={() => setLang(lang === 'en' ? 'am' : lang === 'am' ? 'or' : 'en')}
              className="text-white/70 text-xs font-medium px-2.5 py-1.5 rounded-full border border-white/20">
              {tr.lang_label}
            </button>
            <button onClick={() => setMobileOpen(v => !v)} className="text-white p-1" aria-label="Menu">
              {mobileOpen
                ? <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" /></svg>
                : <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
              }
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-[#1A0E07]/98 backdrop-blur-md border-t border-white/10">
          <div className="px-6 py-6 flex flex-col gap-1">
            {navLinks.map(({ label, to }) => (
              <Link key={to} to={to}
                className={`py-3 text-base font-medium border-b border-white/5 transition-colors ${location.pathname === to ? 'text-[#C17A38]' : 'text-white/80 hover:text-[#C17A38]'}`}>
                {label}
              </Link>
            ))}
            <div className="pt-4 flex flex-col gap-2">
              {(['en', 'am', 'or'] as Lang[]).map(l => (
                <button key={l} onClick={() => { setLang(l); setMobileOpen(false) }}
                  className={`text-left text-sm py-2 px-3 rounded-lg transition-colors ${lang === l ? 'bg-[#C17A38]/20 text-[#C17A38] font-medium' : 'text-white/60 hover:text-white'}`}>
                  {LANG_FULL[l]}
                </button>
              ))}
              <Link to="/admin" onClick={() => setMobileOpen(false)}
                className="mt-2 text-center text-sm py-2.5 rounded-full border border-[#C17A38]/40 text-[#C17A38]">
                {isAdmin ? 'Admin Dashboard' : 'Staff Login'}
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  )
}
