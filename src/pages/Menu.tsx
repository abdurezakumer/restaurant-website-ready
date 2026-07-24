import { useState } from 'react'
import { useApp } from '../store'
import { T } from '../translations'

type Tab = 'starters' | 'mains' | 'desserts' | 'drinks'

export default function Menu() {
  const { lang, content } = useApp()
  const tr = T[lang]
  const [tab, setTab] = useState<Tab>('starters')

  const tabs: { key: Tab; label: string }[] = [
    { key: 'starters', label: tr.cat_starters },
    { key: 'mains', label: tr.cat_mains },
    { key: 'desserts', label: tr.cat_desserts },
    { key: 'drinks', label: tr.cat_drinks },
  ]

  return (
    <div className="bg-[#FAF8F3] min-h-screen">
      {/* Page header */}
      <div className="bg-[#1A0E07] pt-32 pb-16 px-4 text-center relative overflow-hidden">
        <div className="absolute inset-0 opacity-[0.04]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '28px 28px' }} />
        <span className="relative text-[#C17A38] text-sm font-medium tracking-widest uppercase">{tr.menu_sub}</span>
        <h1 className="relative font-display text-white mt-2" style={{ fontSize: 'clamp(2.5rem,6vw,4rem)' }}>
          {tr.menu_title}
        </h1>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        {/* Tabs */}
        <div className="flex overflow-x-auto hide-scrollbar gap-2 mb-10 pb-1 justify-start md:justify-center">
          {tabs.map(({ key, label }) => (
            <button
              key={key}
              onClick={() => setTab(key)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                tab === key
                  ? 'bg-[#C17A38] text-white shadow-lg shadow-[#C17A38]/20'
                  : 'bg-[#EAD9C8] text-[#2C1A0E]/70 hover:bg-[#DDD0BE] hover:text-[#2C1A0E]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Items */}
        <div className="grid sm:grid-cols-2 gap-3">
          {content.menu[tab].map(item => (
            <div key={item.id} className="flex items-start justify-between gap-4 bg-white hover:bg-[#FFFDF9] border border-[#EAD9C8] hover:border-[#C17A38]/30 rounded-xl p-4 transition-all group shadow-sm">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-semibold text-[#2C1A0E] text-[0.95rem]">{item.name}</span>
                  {item.badge && (
                    <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-[#C17A38]/15 text-[#C17A38] whitespace-nowrap">{item.badge}</span>
                  )}
                </div>
                <p className="text-[#2C1A0E]/55 text-sm leading-relaxed">{item.desc}</p>
              </div>
              <span className="text-[#C17A38] font-semibold text-sm whitespace-nowrap flex-shrink-0 mt-0.5">{item.price}</span>
            </div>
          ))}
        </div>

        <div className="mt-12 flex items-center justify-center gap-4">
          <div className="h-px flex-1 bg-[#EAD9C8] max-w-32" />
          <span className="text-[#2C1A0E]/40 text-xs tracking-widest uppercase">{tr.menu_footer_note}</span>
          <div className="h-px flex-1 bg-[#EAD9C8] max-w-32" />
        </div>
      </div>
    </div>
  )
}
