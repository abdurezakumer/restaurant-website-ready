import { Link } from 'react-router-dom'
import { useApp } from '../store'
import { T } from '../translations'

export default function Footer() {
  const { lang, content } = useApp()
  const tr = T[lang]

  const navLinks = [
    { label: tr.nav_home, to: '/' },
    { label: tr.nav_menu, to: '/menu' },
    { label: tr.nav_about, to: '/about' },
    { label: tr.nav_gallery, to: '/gallery' },
    { label: tr.nav_contact, to: '/contact' },
  ]

  return (
    <footer className="bg-[#1A0E07] border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-full bg-[#C17A38] flex items-center justify-center">
                <span className="text-white text-sm font-display font-bold">AT</span>
              </div>
              <span className="font-display text-white text-lg font-semibold">{content.restaurantName}</span>
            </div>
            <p className="text-white/45 text-sm leading-relaxed max-w-xs">{tr.ft_tagline}</p>
            <div className="flex gap-3 mt-5">
              {[
                <path key="ig" d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" />,
                <path key="fb" d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />,
                <path key="tw" d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />,
              ].map((iconPath, i) => (
                <button key={i} className="w-9 h-9 rounded-full bg-white/8 hover:bg-[#C17A38] text-white/60 hover:text-white flex items-center justify-center transition-all">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    {iconPath}
                    {i === 0 && <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>}
                  </svg>
                </button>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="text-white text-sm font-medium mb-4">{tr.ft_links}</h4>
            <ul className="space-y-2.5">
              {navLinks.map(({ label, to }) => (
                <li key={to}>
                  <Link to={to} className="text-white/45 hover:text-[#C17A38] text-sm transition-colors">{label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white text-sm font-medium mb-4">{tr.ft_contact}</h4>
            <ul className="space-y-3 text-sm text-white/45">
              <li className="flex items-start gap-2">
                <svg className="text-[#C17A38] mt-0.5 flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" /><circle cx="12" cy="10" r="3" /></svg>
                <span>{content.address}</span>
              </li>
              <li className="flex items-center gap-2">
                <svg className="text-[#C17A38] flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.8 19.79 19.79 0 01.12 2.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.06-1.35a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" /></svg>
                <a href={`tel:${content.phone}`} className="hover:text-white transition-colors">{content.phone}</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="text-[#C17A38] flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></svg>
                <a href={`mailto:${content.email}`} className="hover:text-white transition-colors">{content.email}</a>
              </li>
              <li className="flex items-center gap-2">
                <svg className="text-[#C17A38] flex-shrink-0" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                <span>{content.weekdayHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/8 pt-6 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-white/30 text-xs">{tr.ft_copy}</p>
          <div className="flex items-center gap-4 text-white/30 text-xs">
            <button className="hover:text-white/60 transition-colors">Privacy Policy</button>
            <span>·</span>
            <button className="hover:text-white/60 transition-colors">Terms of Service</button>
          </div>
        </div>
      </div>
    </footer>
  )
}
