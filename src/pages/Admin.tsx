import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useApp, type MenuItem, type PopularDish, type GalleryImage } from '../store'

// ── Login ───────────────────────────────────────────────────────────────────
export function AdminLogin() {
  const { login } = useApp()
  const navigate = useNavigate()
  const [pw, setPw] = useState('')
  const [err, setErr] = useState(false)

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (login(pw)) {
      navigate('/admin')
    } else {
      setErr(true)
      setPw('')
    }
  }

  return (
    <div className="min-h-screen bg-[#1A0E07] flex items-center justify-center px-4">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-14 h-14 rounded-full bg-[#C17A38] flex items-center justify-center mx-auto mb-4">
            <span className="text-white text-xl font-display font-bold">AT</span>
          </div>
          <h1 className="font-display text-white text-2xl">Staff Login</h1>
          <p className="text-white/40 text-sm mt-1">Enter your password to access the admin panel</p>
        </div>
        <form onSubmit={submit} className="bg-white/5 border border-white/10 rounded-2xl p-7 space-y-4">
          <div>
            <label className="text-white/60 text-xs uppercase tracking-wider block mb-2">Password</label>
            <input
              type="password"
              value={pw}
              onChange={e => { setPw(e.target.value); setErr(false) }}
              placeholder="••••••••"
              className="w-full bg-white/10 border border-white/15 text-white placeholder-white/30 rounded-xl px-4 py-3 text-sm outline-none focus:border-[#C17A38] transition-all"
              autoFocus
            />
            {err && <p className="text-red-400 text-xs mt-2">Incorrect password. Try: admin123</p>}
          </div>
          <button type="submit" className="w-full bg-[#C17A38] hover:bg-[#E8943A] text-white font-medium py-3 rounded-xl transition-all">
            Sign In
          </button>
          <p className="text-white/25 text-xs text-center">Demo password: admin123</p>
        </form>
      </div>
    </div>
  )
}

// ── Admin Dashboard ──────────────────────────────────────────────────────────
type AdminSection = 'overview' | 'menu' | 'popular' | 'about' | 'gallery' | 'contact'
type MenuTab = 'starters' | 'mains' | 'desserts' | 'drinks'

function genId() { return Math.random().toString(36).slice(2, 9) }

export default function Admin() {
  const { isAdmin, logout, content, setContent } = useApp()
  const navigate = useNavigate()
  const [section, setSection] = useState<AdminSection>('overview')
  const [menuTab, setMenuTab] = useState<MenuTab>('starters')
  const [saved, setSaved] = useState(false)
  const [sidebarOpen, setSidebarOpen] = useState(false)

  if (!isAdmin) {
    navigate('/admin/login')
    return null
  }

  const showSaved = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  const save = (patch: Partial<typeof content>) => {
    setContent({ ...content, ...patch })
    showSaved()
  }

  const navItems: { key: AdminSection; label: string; icon: string }[] = [
    { key: 'overview', label: 'Overview', icon: '◻' },
    { key: 'menu', label: 'Menu Items', icon: '≡' },
    { key: 'popular', label: 'Popular Dishes', icon: '★' },
    { key: 'about', label: 'About & Stats', icon: '✦' },
    { key: 'gallery', label: 'Gallery', icon: '⊞' },
    { key: 'contact', label: 'Contact & Hours', icon: '◎' },
  ]

  return (
    <div className="min-h-screen bg-[#FAF8F3] flex">
      {/* Sidebar */}
      <aside className={`fixed lg:static inset-y-0 left-0 z-40 w-64 bg-[#1A0E07] flex flex-col transition-transform duration-300 ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        {/* Logo */}
        <div className="px-6 py-6 border-b border-white/8">
          <div className="flex items-center gap-2.5 mb-1">
            <div className="w-8 h-8 rounded-full bg-[#C17A38] flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-display font-bold">AT</span>
            </div>
            <span className="font-display text-white font-semibold">{content.restaurantName}</span>
          </div>
          <span className="text-white/35 text-xs pl-10">Admin Panel</span>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-5 space-y-1 overflow-y-auto">
          {navItems.map(({ key, label, icon }) => (
            <button
              key={key}
              onClick={() => { setSection(key); setSidebarOpen(false) }}
              className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm font-medium transition-all text-left ${
                section === key
                  ? 'bg-[#C17A38] text-white'
                  : 'text-white/60 hover:bg-white/8 hover:text-white'
              }`}
            >
              <span className="text-base w-5 flex-shrink-0">{icon}</span>
              {label}
            </button>
          ))}
        </nav>

        {/* Bottom */}
        <div className="px-3 py-4 border-t border-white/8 space-y-1">
          <button
            onClick={() => navigate('/')}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-white hover:bg-white/8 transition-all text-left"
          >
            <span>↗</span> View Website
          </button>
          <button
            onClick={() => { logout(); navigate('/') }}
            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-sm text-white/50 hover:text-red-400 hover:bg-red-500/10 transition-all text-left"
          >
            <span>⏻</span> Sign Out
          </button>
        </div>
      </aside>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="fixed inset-0 z-30 bg-black/50 lg:hidden" onClick={() => setSidebarOpen(false)} />}

      {/* Main */}
      <div className="flex-1 min-w-0">
        {/* Top bar */}
        <header className="bg-white border-b border-[#EAD9C8] px-6 py-4 flex items-center justify-between sticky top-0 z-20">
          <div className="flex items-center gap-4">
            <button onClick={() => setSidebarOpen(true)} className="lg:hidden text-[#2C1A0E]/60 hover:text-[#2C1A0E] p-1">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" /></svg>
            </button>
            <h1 className="font-semibold text-[#2C1A0E] capitalize">{navItems.find(n => n.key === section)?.label}</h1>
          </div>
          {saved && (
            <span className="text-green-700 bg-green-50 border border-green-200 text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5">
              <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="20 6 9 17 4 12" /></svg>
              Saved
            </span>
          )}
        </header>

        {/* Content */}
        <main className="p-6 md:p-8 max-w-5xl">
          {section === 'overview' && <OverviewSection content={content} navigate={navigate} setSection={setSection} />}
          {section === 'menu' && <MenuSection content={content} save={save} menuTab={menuTab} setMenuTab={setMenuTab} />}
          {section === 'popular' && <PopularSection content={content} save={save} />}
          {section === 'about' && <AboutSection content={content} save={save} />}
          {section === 'gallery' && <GallerySection content={content} save={save} />}
          {section === 'contact' && <ContactSection content={content} save={save} />}
        </main>
      </div>
    </div>
  )
}

// ── Overview ─────────────────────────────────────────────────────────────────
function OverviewSection({ content, navigate, setSection }: { content: any; navigate: any; setSection: any }) {
  const totalItems = Object.values(content.menu as Record<string, MenuItem[]>).flat().length
  const stats = [
    { label: 'Menu Items', value: totalItems, color: 'bg-amber-50 text-amber-700 border-amber-200' },
    { label: 'Popular Dishes', value: content.popularDishes.length, color: 'bg-orange-50 text-orange-700 border-orange-200' },
    { label: 'Gallery Photos', value: content.gallery.length, color: 'bg-stone-50 text-stone-700 border-stone-200' },
  ]

  return (
    <div className="space-y-8">
      <div>
        <h2 className="font-display text-[#2C1A0E] text-2xl mb-1">Welcome back 👋</h2>
        <p className="text-[#2C1A0E]/55 text-sm">Manage your restaurant content from one place.</p>
      </div>

      <div className="grid sm:grid-cols-3 gap-4">
        {stats.map(({ label, value, color }) => (
          <div key={label} className={`rounded-2xl border p-5 ${color}`}>
            <div className="text-3xl font-display font-bold">{value}</div>
            <div className="text-sm font-medium mt-1 opacity-80">{label}</div>
          </div>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {[
          { label: 'Edit Menu', desc: 'Add, edit or remove menu items', section: 'menu' as AdminSection },
          { label: 'Popular Dishes', desc: 'Manage featured dishes on homepage', section: 'popular' as AdminSection },
          { label: 'About Content', desc: 'Edit your story, stats and info', section: 'about' as AdminSection },
          { label: 'Gallery Photos', desc: 'Manage your photo gallery', section: 'gallery' as AdminSection },
          { label: 'Contact & Hours', desc: 'Update address, phone, hours', section: 'contact' as AdminSection },
          { label: 'View Website', desc: 'See changes live on your site', section: null as any },
        ].map(({ label, desc, section }) => (
          <button
            key={label}
            onClick={() => section ? setSection(section) : navigate('/')}
            className="flex items-start gap-4 bg-white border border-[#EAD9C8] hover:border-[#C17A38]/40 rounded-2xl p-5 text-left group transition-all hover:shadow-md"
          >
            <div className="flex-1">
              <div className="font-semibold text-[#2C1A0E] group-hover:text-[#C17A38] transition-colors">{label}</div>
              <div className="text-[#2C1A0E]/50 text-sm mt-0.5">{desc}</div>
            </div>
            <svg className="text-[#2C1A0E]/30 group-hover:text-[#C17A38] mt-0.5 transition-colors" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12" /><polyline points="12 5 19 12 12 19" /></svg>
          </button>
        ))}
      </div>
    </div>
  )
}

// ── Menu Manager ─────────────────────────────────────────────────────────────
function MenuSection({ content, save, menuTab, setMenuTab }: { content: any; save: any; menuTab: MenuTab; setMenuTab: any }) {
  const [editing, setEditing] = useState<MenuItem | null>(null)
  const [isNew, setIsNew] = useState(false)

  const tabs: { key: MenuTab; label: string }[] = [
    { key: 'starters', label: 'Starters' },
    { key: 'mains', label: 'Mains' },
    { key: 'desserts', label: 'Desserts' },
    { key: 'drinks', label: 'Drinks' },
  ]

  const items: MenuItem[] = content.menu[menuTab] ?? []

  const deleteItem = (id: string) => {
    save({ menu: { ...content.menu, [menuTab]: items.filter(i => i.id !== id) } })
  }

  const openNew = () => {
    setEditing({ id: genId(), name: '', desc: '', price: '', badge: '' })
    setIsNew(true)
  }

  const submitEdit = (item: MenuItem) => {
    const list = isNew ? [...items, item] : items.map(i => i.id === item.id ? item : i)
    save({ menu: { ...content.menu, [menuTab]: list } })
    setEditing(null)
    setIsNew(false)
  }

  return (
    <div className="space-y-6">
      {/* Tabs */}
      <div className="flex gap-2 flex-wrap">
        {tabs.map(({ key, label }) => (
          <button key={key} onClick={() => setMenuTab(key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${menuTab === key ? 'bg-[#C17A38] text-white' : 'bg-[#EAD9C8] text-[#2C1A0E]/70 hover:bg-[#DDD0BE]'}`}>
            {label} ({(content.menu[key] ?? []).length})
          </button>
        ))}
      </div>

      {/* Items list */}
      <div className="bg-white rounded-2xl border border-[#EAD9C8] overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-[#EAD9C8]">
          <h3 className="font-semibold text-[#2C1A0E]">{items.length} items</h3>
          <button onClick={openNew} className="bg-[#C17A38] hover:bg-[#E8943A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-all flex items-center gap-1.5">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
            Add Item
          </button>
        </div>
        {items.map(item => (
          <div key={item.id} className="flex items-start justify-between gap-4 px-5 py-4 border-b border-[#EAD9C8] last:border-b-0 hover:bg-[#FAF8F3] group">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-medium text-[#2C1A0E]">{item.name}</span>
                {item.badge && <span className="text-[10px] bg-[#C17A38]/15 text-[#C17A38] px-2 py-0.5 rounded-full">{item.badge}</span>}
              </div>
              <p className="text-[#2C1A0E]/50 text-sm mt-0.5 truncate">{item.desc}</p>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <span className="text-[#C17A38] font-semibold text-sm">{item.price}</span>
              <button onClick={() => { setEditing(item); setIsNew(false) }} className="text-[#2C1A0E]/40 hover:text-[#2C1A0E] p-1.5 rounded-lg hover:bg-[#EAD9C8] transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 4H4a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7" /><path d="M18.5 2.5a2.121 2.121 0 013 3L12 15l-4 1 1-4 9.5-9.5z" /></svg>
              </button>
              <button onClick={() => deleteItem(item.id)} className="text-red-400/60 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 transition-all">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" /></svg>
              </button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="px-5 py-12 text-center text-[#2C1A0E]/40 text-sm">No items yet — add your first one.</div>
        )}
      </div>

      {/* Edit modal */}
      {editing && (
        <ItemEditModal item={editing} isNew={isNew} onSave={submitEdit} onClose={() => { setEditing(null); setIsNew(false) }} />
      )}
    </div>
  )
}

function ItemEditModal({ item, isNew, onSave, onClose }: { item: MenuItem; isNew: boolean; onSave: (i: MenuItem) => void; onClose: () => void }) {
  const [form, setForm] = useState<MenuItem>(item)
  const set = (k: keyof MenuItem, v: string) => setForm(f => ({ ...f, [k]: v }))

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <h3 className="font-display text-[#2C1A0E] text-xl mb-5">{isNew ? 'Add Menu Item' : 'Edit Menu Item'}</h3>
        <div className="space-y-4">
          <Field label="Dish Name" value={form.name} onChange={v => set('name', v)} placeholder="e.g. Doro Wat" required />
          <Field label="Description" value={form.desc} onChange={v => set('desc', v)} placeholder="Brief description..." multiline />
          <div className="grid grid-cols-2 gap-3">
            <Field label="Price" value={form.price} onChange={v => set('price', v)} placeholder="e.g. 280 ETB" />
            <Field label="Badge (optional)" value={form.badge ?? ''} onChange={v => set('badge', v)} placeholder="e.g. Vegan" />
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button onClick={onClose} className="flex-1 border border-[#EAD9C8] text-[#2C1A0E]/60 py-2.5 rounded-xl text-sm hover:bg-[#FAF8F3] transition-all">Cancel</button>
          <button onClick={() => onSave(form)} disabled={!form.name || !form.price}
            className="flex-1 bg-[#C17A38] disabled:opacity-40 hover:bg-[#E8943A] text-white py-2.5 rounded-xl text-sm font-medium transition-all">
            {isNew ? 'Add Item' : 'Save Changes'}
          </button>
        </div>
      </div>
    </div>
  )
}

// ── Popular Dishes ────────────────────────────────────────────────────────────
function PopularSection({ content, save }: { content: any; save: any }) {
  const [editing, setEditing] = useState<PopularDish | null>(null)
  const [isNew, setIsNew] = useState(false)
  const dishes: PopularDish[] = content.popularDishes

  const del = (id: string) => save({ popularDishes: dishes.filter(d => d.id !== id) })
  const openNew = () => { setEditing({ id: genId(), name: '', desc: '', price: '', img: '', tag: '' }); setIsNew(true) }
  const submit = (d: PopularDish) => {
    const list = isNew ? [...dishes, d] : dishes.map(x => x.id === d.id ? d : x)
    save({ popularDishes: list })
    setEditing(null)
  }

  return (
    <div className="space-y-5">
      <div className="flex justify-between items-center">
        <p className="text-[#2C1A0E]/55 text-sm">These appear as featured cards on the homepage.</p>
        <button onClick={openNew} className="bg-[#C17A38] hover:bg-[#E8943A] text-white text-sm font-medium px-4 py-2 rounded-lg transition-all flex items-center gap-1.5">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          Add Dish
        </button>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        {dishes.map(d => (
          <div key={d.id} className="bg-white border border-[#EAD9C8] rounded-2xl overflow-hidden flex flex-col">
            <div className="h-40 bg-[#EAD9C8] overflow-hidden">
              {d.img ? <img src={d.img} alt={d.name} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-[#2C1A0E]/25 text-sm">No image</div>}
            </div>
            <div className="p-4 flex-1">
              <div className="flex items-start justify-between gap-2 mb-1">
                <span className="font-semibold text-[#2C1A0E]">{d.name || 'Untitled'}</span>
                <span className="text-[#C17A38] font-semibold text-sm">{d.price}</span>
              </div>
              {d.tag && <span className="text-[10px] bg-[#1A0E07]/10 text-[#2C1A0E]/60 px-2 py-0.5 rounded-full">{d.tag}</span>}
              <p className="text-[#2C1A0E]/50 text-xs mt-2 line-clamp-2">{d.desc}</p>
            </div>
            <div className="flex border-t border-[#EAD9C8]">
              <button onClick={() => { setEditing(d); setIsNew(false) }} className="flex-1 py-2.5 text-sm text-[#2C1A0E]/60 hover:text-[#2C1A0E] hover:bg-[#FAF8F3] transition-all">Edit</button>
              <div className="w-px bg-[#EAD9C8]" />
              <button onClick={() => del(d.id)} className="flex-1 py-2.5 text-sm text-red-400/70 hover:text-red-500 hover:bg-red-50 transition-all">Remove</button>
            </div>
          </div>
        ))}
      </div>

      {editing && (
        <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center p-4" onClick={() => setEditing(null)}>
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-6 space-y-4" onClick={e => e.stopPropagation()}>
            <h3 className="font-display text-[#2C1A0E] text-xl">{isNew ? 'Add Popular Dish' : 'Edit Popular Dish'}</h3>
            <Field label="Name" value={editing.name} onChange={v => setEditing(e => e && ({ ...e, name: v }))} placeholder="Dish name" />
            <Field label="Description" value={editing.desc} onChange={v => setEditing(e => e && ({ ...e, desc: v }))} placeholder="Short description" multiline />
            <div className="grid grid-cols-2 gap-3">
              <Field label="Price" value={editing.price} onChange={v => setEditing(e => e && ({ ...e, price: v }))} placeholder="320 ETB" />
              <Field label="Tag" value={editing.tag} onChange={v => setEditing(e => e && ({ ...e, tag: v }))} placeholder="Chef's Pick" />
            </div>
            <Field label="Image URL" value={editing.img} onChange={v => setEditing(e => e && ({ ...e, img: v }))} placeholder="https://images.unsplash.com/..." />
            {editing.img && <img src={editing.img} alt="preview" className="w-full h-32 object-cover rounded-xl" />}
            <div className="flex gap-3 pt-2">
              <button onClick={() => setEditing(null)} className="flex-1 border border-[#EAD9C8] text-[#2C1A0E]/60 py-2.5 rounded-xl text-sm">Cancel</button>
              <button onClick={() => submit(editing!)} className="flex-1 bg-[#C17A38] hover:bg-[#E8943A] text-white py-2.5 rounded-xl text-sm font-medium transition-all">
                {isNew ? 'Add Dish' : 'Save'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

// ── About & Stats ─────────────────────────────────────────────────────────────
function AboutSection({ content, save }: { content: any; save: any }) {
  const [f, setF] = useState({
    restaurantName: content.restaurantName,
    heroTagline: content.heroTagline,
    heroSubtitle: content.heroSubtitle,
    aboutTitle: content.aboutTitle,
    aboutP1: content.aboutP1,
    aboutP2: content.aboutP2,
    stat1n: content.stat1n, stat1l: content.stat1l,
    stat2n: content.stat2n, stat2l: content.stat2l,
    stat3n: content.stat3n, stat3l: content.stat3l,
  })
  const set = (k: string, v: string) => setF(x => ({ ...x, [k]: v }))

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#EAD9C8] rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-[#2C1A0E]">Restaurant Identity</h3>
        <Field label="Restaurant Name" value={f.restaurantName} onChange={v => set('restaurantName', v)} />
        <Field label="Hero Tagline (small text above title)" value={f.heroTagline} onChange={v => set('heroTagline', v)} />
        <Field label="Hero Subtitle" value={f.heroSubtitle} onChange={v => set('heroSubtitle', v)} multiline />
      </div>

      <div className="bg-white border border-[#EAD9C8] rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-[#2C1A0E]">About Section</h3>
        <Field label="About Page Title" value={f.aboutTitle} onChange={v => set('aboutTitle', v)} />
        <Field label="Paragraph 1" value={f.aboutP1} onChange={v => set('aboutP1', v)} multiline />
        <Field label="Paragraph 2" value={f.aboutP2} onChange={v => set('aboutP2', v)} multiline />
      </div>

      <div className="bg-white border border-[#EAD9C8] rounded-2xl p-6">
        <h3 className="font-semibold text-[#2C1A0E] mb-4">Statistics</h3>
        <div className="grid sm:grid-cols-3 gap-4">
          {[
            { nKey: 'stat1n', lKey: 'stat1l', label: 'Stat 1' },
            { nKey: 'stat2n', lKey: 'stat2l', label: 'Stat 2' },
            { nKey: 'stat3n', lKey: 'stat3l', label: 'Stat 3' },
          ].map(({ nKey, lKey, label }) => (
            <div key={label} className="bg-[#FAF8F3] rounded-xl p-4 space-y-2">
              <div className="text-xs font-medium text-[#2C1A0E]/50 uppercase tracking-wider">{label}</div>
              <Field label="Number" value={(f as any)[nKey]} onChange={v => set(nKey, v)} placeholder="14+" />
              <Field label="Label" value={(f as any)[lKey]} onChange={v => set(lKey, v)} placeholder="Years of Excellence" />
            </div>
          ))}
        </div>
      </div>

      <button onClick={() => save(f)} className="bg-[#C17A38] hover:bg-[#E8943A] text-white font-medium px-7 py-3 rounded-xl transition-all">
        Save All Changes
      </button>
    </div>
  )
}

// ── Gallery ───────────────────────────────────────────────────────────────────
function GallerySection({ content, save }: { content: any; save: any }) {
  const [newUrl, setNewUrl] = useState('')
  const [newAlt, setNewAlt] = useState('')
  const images: GalleryImage[] = content.gallery

  const add = () => {
    if (!newUrl.trim()) return
    save({ gallery: [...images, { id: genId(), src: newUrl.trim(), alt: newAlt || 'Gallery image' }] })
    setNewUrl('')
    setNewAlt('')
  }

  const del = (id: string) => save({ gallery: images.filter(i => i.id !== id) })

  return (
    <div className="space-y-6">
      {/* Add new */}
      <div className="bg-white border border-[#EAD9C8] rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-[#2C1A0E]">Add Photo</h3>
        <Field label="Image URL" value={newUrl} onChange={setNewUrl} placeholder="https://images.unsplash.com/photo-..." />
        <Field label="Alt Text (for accessibility)" value={newAlt} onChange={setNewAlt} placeholder="Describe the image" />
        {newUrl && <img src={newUrl} alt="preview" className="w-full h-40 object-cover rounded-xl" onError={() => {}} />}
        <button onClick={add} disabled={!newUrl.trim()} className="bg-[#C17A38] disabled:opacity-40 hover:bg-[#E8943A] text-white font-medium px-5 py-2.5 rounded-xl text-sm transition-all flex items-center gap-2">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" /></svg>
          Add to Gallery
        </button>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
        {images.map(img => (
          <div key={img.id} className="relative group rounded-xl overflow-hidden bg-[#EAD9C8] aspect-square">
            <img src={img.src} alt={img.alt} className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all flex items-center justify-center">
              <button onClick={() => del(img.id)} className="opacity-0 group-hover:opacity-100 transition-opacity bg-red-500 text-white rounded-full p-2 hover:bg-red-600">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><polyline points="3 6 5 6 21 6" /><path d="M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a1 1 0 011-1h4a1 1 0 011 1v2" /></svg>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

// ── Contact & Hours ───────────────────────────────────────────────────────────
function ContactSection({ content, save }: { content: any; save: any }) {
  const [f, setF] = useState({
    address: content.address,
    phone: content.phone,
    email: content.email,
    weekdayLabel: content.weekdayLabel,
    weekdayHours: content.weekdayHours,
    weekendLabel: content.weekendLabel,
    weekendHours: content.weekendHours,
  })
  const set = (k: string, v: string) => setF(x => ({ ...x, [k]: v }))

  return (
    <div className="space-y-6">
      <div className="bg-white border border-[#EAD9C8] rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-[#2C1A0E]">Contact Information</h3>
        <Field label="Address" value={f.address} onChange={v => set('address', v)} placeholder="Street, City, Country" />
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Phone" value={f.phone} onChange={v => set('phone', v)} placeholder="+251 911 234 567" />
          <Field label="Email" value={f.email} onChange={v => set('email', v)} placeholder="hello@example.com" />
        </div>
      </div>

      <div className="bg-white border border-[#EAD9C8] rounded-2xl p-6 space-y-4">
        <h3 className="font-semibold text-[#2C1A0E]">Opening Hours</h3>
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Weekday Label" value={f.weekdayLabel} onChange={v => set('weekdayLabel', v)} placeholder="Monday – Friday" />
          <Field label="Weekday Hours" value={f.weekdayHours} onChange={v => set('weekdayHours', v)} placeholder="11:00 AM – 10:00 PM" />
          <Field label="Weekend Label" value={f.weekendLabel} onChange={v => set('weekendLabel', v)} placeholder="Saturday – Sunday" />
          <Field label="Weekend Hours" value={f.weekendHours} onChange={v => set('weekendHours', v)} placeholder="10:00 AM – 11:00 PM" />
        </div>
      </div>

      <button onClick={() => save(f)} className="bg-[#C17A38] hover:bg-[#E8943A] text-white font-medium px-7 py-3 rounded-xl transition-all">
        Save Changes
      </button>
    </div>
  )
}

// ── Shared Field ─────────────────────────────────────────────────────────────
function Field({ label, value, onChange, placeholder, required, multiline }: {
  label: string; value: string; onChange: (v: string) => void
  placeholder?: string; required?: boolean; multiline?: boolean
}) {
  const base = "w-full bg-[#FAF8F3] border border-[#EAD9C8] text-[#2C1A0E] placeholder-[#2C1A0E]/30 rounded-xl px-4 py-2.5 text-sm outline-none focus:border-[#C17A38] focus:bg-white transition-all"
  return (
    <div>
      <label className="text-[#2C1A0E]/55 text-xs font-medium uppercase tracking-wider block mb-1.5">{label}</label>
      {multiline
        ? <textarea value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required} rows={3} className={`${base} resize-none`} />
        : <input type="text" value={value} onChange={e => onChange(e.target.value)} placeholder={placeholder} required={required} className={base} />
      }
    </div>
  )
}
