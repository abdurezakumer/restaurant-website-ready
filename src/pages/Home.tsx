import { useNavigate } from 'react-router-dom'
import { useApp } from '../store'
import { T } from '../translations'

export default function Home() {
  const { lang, content } = useApp()
  const tr = T[lang]
  const navigate = useNavigate()

  return (
    <div className="bg-[#FAF8F3]">
      {/* ── HERO ── */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-[#1A0E07]">
          <img
            src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&h=1080&fit=crop&auto=format"
            alt="Addis Table restaurant interior"
            className="w-full h-full object-cover opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#1A0E07]/60 via-[#1A0E07]/30 to-[#1A0E07]/80" />
        </div>

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center pt-20">
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 text-white/90 text-xs font-medium px-4 py-2 rounded-full mb-8 tracking-wider uppercase">
            <span className="w-1.5 h-1.5 rounded-full bg-[#C17A38]" />
            {tr.hero_tag}
          </div>

          <h1 className="font-display text-white leading-[1.05] mb-6" style={{ fontSize: 'clamp(3rem,10vw,7rem)' }}>
            {content.restaurantName}
          </h1>

          <p className="text-white/70 max-w-2xl mx-auto mb-10 leading-relaxed" style={{ fontSize: 'clamp(1rem,2.5vw,1.2rem)' }}>
            {content.heroSubtitle}
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => navigate('/menu')}
              className="bg-[#C17A38] hover:bg-[#E8943A] text-white font-medium px-8 py-4 rounded-full text-base transition-all hover:scale-105 hover:shadow-lg hover:shadow-[#C17A38]/30 flex items-center gap-2"
            >
              {tr.hero_cta1}
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </button>
            <button
              onClick={() => navigate('/gallery')}
              className="bg-white/10 hover:bg-white/20 backdrop-blur-sm border border-white/30 text-white font-medium px-8 py-4 rounded-full text-base transition-all"
            >
              {tr.hero_cta2}
            </button>
          </div>

          <div className="mt-12 flex items-center justify-center gap-1.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} width="14" height="14" viewBox="0 0 24 24" fill="#C17A38" className="flex-shrink-0">
                <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2" />
              </svg>
            ))}
            <span className="text-white/60 text-sm ml-2">{tr.hero_rating}</span>
          </div>
        </div>

        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 animate-bounce">
          <div className="w-0.5 h-10 bg-gradient-to-b from-white/0 to-white/40 rounded-full" />
        </div>
      </section>

      {/* ── POPULAR DISHES ── */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <span className="text-[#C17A38] text-sm font-medium tracking-widest uppercase">{tr.popular_sub}</span>
            <h2 className="font-display text-[#2C1A0E] mt-2" style={{ fontSize: 'clamp(2rem,5vw,3rem)' }}>
              {tr.popular_title}
            </h2>
          </div>

          <div className="flex md:grid md:grid-cols-4 gap-5 overflow-x-auto hide-scrollbar pb-4 md:pb-0">
            {content.popularDishes.map(dish => (
              <div
                key={dish.id}
                className="flex-shrink-0 w-72 md:w-auto bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-1 group cursor-pointer"
                onClick={() => navigate('/menu')}
              >
                <div className="relative h-48 bg-[#EAD9C8] overflow-hidden">
                  <img src={dish.img} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute top-3 left-3">
                    <span className="bg-[#1A0E07]/80 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1 rounded-full">{dish.tag}</span>
                  </div>
                </div>
                <div className="p-5">
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="font-display text-[#2C1A0E] text-lg font-semibold leading-tight">{dish.name}</h3>
                    <span className="text-[#C17A38] font-semibold text-sm whitespace-nowrap flex-shrink-0 mt-0.5">{dish.price}</span>
                  </div>
                  <p className="text-[#2C1A0E]/60 text-sm leading-relaxed">{dish.desc}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              onClick={() => navigate('/menu')}
              className="inline-flex items-center gap-2 border border-[#C17A38] text-[#C17A38] hover:bg-[#C17A38] hover:text-white font-medium px-7 py-3 rounded-full transition-all"
            >
              View Full Menu
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </button>
          </div>
        </div>
      </section>

      {/* ── QUICK ABOUT STRIP ── */}
      <section className="bg-[#1A0E07] py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-3 gap-8 md:gap-16 text-center">
            {[
              [content.stat1n, content.stat1l],
              [content.stat2n, content.stat2l],
              [content.stat3n, content.stat3l],
            ].map(([num, label], i) => (
              <div key={i}>
                <div className="font-display text-[#C17A38] text-3xl md:text-4xl font-bold">{num}</div>
                <div className="text-white/50 text-xs md:text-sm mt-2">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── FEATURED IMAGE STRIP ── */}
      <section className="py-20 md:py-28 bg-[#F4EDE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-2 md:grid-cols-3 gap-3 md:gap-4">
            {content.gallery.slice(0, 6).map((img, i) => (
              <div
                key={img.id}
                className={`rounded-2xl overflow-hidden bg-[#EAD9C8] group cursor-pointer ${i === 0 ? 'md:row-span-2' : ''}`}
                style={{ minHeight: i === 0 ? '280px' : '180px' }}
                onClick={() => navigate('/gallery')}
              >
                <img src={img.src} alt={img.alt} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" style={{ minHeight: 'inherit' }} />
              </div>
            ))}
          </div>
          <div className="text-center mt-10">
            <button
              onClick={() => navigate('/gallery')}
              className="inline-flex items-center gap-2 border border-[#2C1A0E] text-[#2C1A0E] hover:bg-[#2C1A0E] hover:text-white font-medium px-7 py-3 rounded-full transition-all"
            >
              View Full Gallery
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
            </button>
          </div>
        </div>
      </section>
    </div>
  )
}
