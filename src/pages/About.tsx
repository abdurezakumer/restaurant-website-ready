import { useApp } from '../store'
import { T } from '../translations'

const team = [
  { name: 'Chef Tigist Bekele', role: 'Head Chef & Founder', img: 'https://images.unsplash.com/photo-1583394293214-0d3a2f56c6c7?w=400&h=400&fit=crop&auto=format&face' },
  { name: 'Biruk Alemu', role: 'Sous Chef', img: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf7?w=400&h=400&fit=crop&auto=format' },
  { name: 'Meron Tadesse', role: 'Pastry & Coffee Lead', img: 'https://images.unsplash.com/photo-1559583985-c80d8ad9b29f?w=400&h=400&fit=crop&auto=format' },
]

export default function About() {
  const { lang, content } = useApp()
  const tr = T[lang]

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Header */}
      <div className="bg-[#1A0E07] pt-32 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <span className="relative text-[#C17A38] text-sm font-medium tracking-widest uppercase">{tr.about_tag}</span>
        <h1 className="relative font-display text-white mt-2" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)' }}>
          {content.aboutTitle}
        </h1>
      </div>

      {/* Story */}
      <section className="py-20 md:py-28">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <div>
              <p className="text-[#2C1A0E]/65 leading-[1.9] mb-5 text-lg">{content.aboutP1}</p>
              <p className="text-[#2C1A0E]/65 leading-[1.9] text-lg">{content.aboutP2}</p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-6 mt-10 py-8 border-t border-b border-[#EAD9C8]">
                {[
                  [content.stat1n, content.stat1l],
                  [content.stat2n, content.stat2l],
                  [content.stat3n, content.stat3l],
                ].map(([num, label], i) => (
                  <div key={i} className="text-center">
                    <div className="font-display text-[#C17A38] text-2xl font-bold">{num}</div>
                    <div className="text-[#2C1A0E]/55 text-xs mt-1 leading-tight">{label}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Image collage */}
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="row-span-2 rounded-2xl overflow-hidden h-96 bg-[#EAD9C8]">
                  <img src="https://images.unsplash.com/photo-1560130934-590b85fc08e7?w=500&h=700&fit=crop&auto=format" alt="Restaurant ambiance" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden h-44 bg-[#EAD9C8]">
                  <img src="https://images.unsplash.com/photo-1631166092772-d07aed54b9a0?w=400&h=320&fit=crop&auto=format" alt="Ethiopian coffee" className="w-full h-full object-cover" />
                </div>
                <div className="rounded-2xl overflow-hidden h-44 bg-[#EAD9C8]">
                  <img src="https://images.unsplash.com/photo-1630861412757-d9743d318312?w=400&h=320&fit=crop&auto=format" alt="Food preparation" className="w-full h-full object-cover" />
                </div>
              </div>
              <div className="absolute -bottom-4 -left-4 bg-[#C17A38] text-white rounded-2xl p-4 shadow-xl">
                <div className="font-display text-3xl font-bold leading-none">{content.stat1n}</div>
                <div className="text-white/80 text-xs mt-1">{content.stat1l}</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-16 md:py-24 bg-[#F4EDE3]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[#2C1A0E] text-center mb-12" style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)' }}>
            {tr.values_title}
          </h2>
          <div className="grid md:grid-cols-3 gap-6">
            {[
              { icon: '🌿', title: tr.val1_title, desc: tr.val1_desc },
              { icon: '🤝', title: tr.val2_title, desc: tr.val2_desc },
              { icon: '🌍', title: tr.val3_title, desc: tr.val3_desc },
            ].map(({ icon, title, desc }, i) => (
              <div key={i} className="bg-white rounded-2xl p-7 shadow-sm border border-[#EAD9C8]">
                <div className="text-3xl mb-4">{icon}</div>
                <h3 className="font-display text-[#2C1A0E] text-xl font-semibold mb-3">{title}</h3>
                <p className="text-[#2C1A0E]/60 text-sm leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="font-display text-[#2C1A0E] text-center mb-12" style={{ fontSize: 'clamp(1.75rem,4vw,2.5rem)' }}>
            {tr.team_title}
          </h2>
          <div className="grid sm:grid-cols-3 gap-6 max-w-3xl mx-auto">
            {team.map(({ name, role, img }) => (
              <div key={name} className="text-center group">
                <div className="w-36 h-36 rounded-full overflow-hidden mx-auto mb-4 bg-[#EAD9C8] ring-4 ring-[#EAD9C8] group-hover:ring-[#C17A38]/40 transition-all">
                  <img src={img} alt={name} className="w-full h-full object-cover" />
                </div>
                <h3 className="font-display text-[#2C1A0E] font-semibold text-lg leading-tight">{name}</h3>
                <p className="text-[#C17A38] text-sm mt-1">{role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full-width image */}
      <div className="h-80 md:h-[420px] bg-[#EAD9C8] overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1667388969250-1c7220bf3f37?w=1920&h=600&fit=crop&auto=format"
          alt="Our restaurant"
          className="w-full h-full object-cover"
        />
      </div>
    </div>
  )
}
