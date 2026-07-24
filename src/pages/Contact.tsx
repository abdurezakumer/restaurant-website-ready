import { useApp } from '../store'
import { T } from '../translations'

export default function Contact() {
  const { lang, content } = useApp()
  const tr = T[lang]

  const socials = [
    { label: 'Instagram', icon: <><rect x="2" y="2" width="20" height="20" rx="5" ry="5" /><path d="M16 11.37A4 4 0 1112.63 8 4 4 0 0116 11.37z" /><line x1="17.5" y1="6.5" x2="17.51" y2="6.5" /></>, href: '#' },
    { label: 'Facebook', icon: <path d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3z" />, href: '#' },
    { label: 'Twitter / X', icon: <path d="M23 3a10.9 10.9 0 01-3.14 1.53 4.48 4.48 0 00-7.86 3v1A10.66 10.66 0 013 4s-4 9 5 13a11.64 11.64 0 01-7 2c9 5 20 0 20-11.5a4.5 4.5 0 00-.08-.83A7.72 7.72 0 0023 3z" />, href: '#' },
    { label: 'TikTok', icon: <path d="M9 12a4 4 0 104 4V4a5 5 0 005 5" />, href: '#' },
  ]

  const contactItems = [
    {
      icon: <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0118 0z" />,
      extra: <circle cx="12" cy="10" r="3" />,
      label: 'Address',
      value: content.address,
      href: `https://maps.google.com/?q=${encodeURIComponent(content.address)}`,
    },
    {
      icon: <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.07 8.8 19.79 19.79 0 01.12 2.18 2 2 0 012.11 0h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 7.91a16 16 0 006.72 6.72l1.06-1.35a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />,
      label: 'Phone',
      value: content.phone,
      href: `tel:${content.phone.replace(/\s/g, '')}`,
    },
    {
      icon: <><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" /><polyline points="22,6 12,13 2,6" /></>,
      label: 'Email',
      value: content.email,
      href: `mailto:${content.email}`,
    },
  ]

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Header */}
      <div className="bg-[#1A0E07] pt-32 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <span className="relative text-[#C17A38] text-sm font-medium tracking-widest uppercase">{tr.contact_sub}</span>
        <h1 className="relative font-display text-white mt-2" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)' }}>
          {tr.contact_title}
        </h1>
      </div>

      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-5 gap-10 items-start">
            {/* Map */}
            <div className="lg:col-span-3 rounded-2xl overflow-hidden shadow-lg h-80 md:h-[460px] bg-[#EAD9C8]">
              <iframe
                title="Addis Table Location"
                src="https://www.openstreetmap.org/export/embed.html?bbox=38.74,8.98,38.80,9.04&layer=mapnik&marker=9.0105,38.7636"
                className="w-full h-full border-0"
                loading="lazy"
              />
            </div>

            {/* Info cards */}
            <div className="lg:col-span-2 space-y-5">
              {/* Hours */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EAD9C8]">
                <h3 className="font-display text-[#2C1A0E] font-semibold text-lg mb-4 flex items-center gap-2">
                  <svg className="text-[#C17A38]" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                  {tr.hours_title}
                </h3>
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#2C1A0E]/65">{content.weekdayLabel}</span>
                    <span className="font-medium text-[#2C1A0E]">{content.weekdayHours}</span>
                  </div>
                  <div className="h-px bg-[#EAD9C8]" />
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-[#2C1A0E]/65">{content.weekendLabel}</span>
                    <span className="font-medium text-[#2C1A0E]">{content.weekendHours}</span>
                  </div>
                </div>
              </div>

              {/* Contact details */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-[#EAD9C8] space-y-4">
                {contactItems.map(({ icon, extra, label, value, href }, i) => (
                  <div key={i}>
                    {i > 0 && <div className="h-px bg-[#EAD9C8] -mx-0 mb-4" />}
                    <div className="flex items-start gap-3">
                      <svg className="text-[#C17A38] mt-0.5 flex-shrink-0" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {icon}{extra}
                      </svg>
                      <div>
                        <div className="text-xs font-medium text-[#2C1A0E]/50 uppercase tracking-wider mb-1">{label}</div>
                        <a href={href} target="_blank" rel="noreferrer" className="text-[#2C1A0E] text-sm hover:text-[#C17A38] transition-colors leading-relaxed">{value}</a>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social */}
              <div className="bg-[#1A0E07] rounded-2xl p-6">
                <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-4">{tr.social_title}</p>
                <div className="grid grid-cols-2 gap-2">
                  {socials.map(({ label, icon, href }) => (
                    <a key={label} href={href}
                      className="flex items-center gap-2.5 bg-white/8 hover:bg-[#C17A38]/20 border border-white/10 hover:border-[#C17A38]/30 text-white/70 hover:text-white rounded-xl px-3 py-2.5 text-xs font-medium transition-all">
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        {icon}
                      </svg>
                      {label}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
