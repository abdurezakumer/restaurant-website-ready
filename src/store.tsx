import { createContext, useContext, useState, type ReactNode } from 'react'
import type { Lang } from './translations'

export interface MenuItem {
  id: string
  name: string
  desc: string
  price: string
  badge?: string
  img?: string
}

export interface PopularDish {
  id: string
  name: string
  desc: string
  price: string
  img: string
  tag: string
}

export interface GalleryImage {
  id: string
  src: string
  alt: string
}

export interface SiteContent {
  restaurantName: string
  heroTagline: string
  heroSubtitle: string
  aboutTitle: string
  aboutP1: string
  aboutP2: string
  stat1n: string; stat1l: string
  stat2n: string; stat2l: string
  stat3n: string; stat3l: string
  address: string
  phone: string
  email: string
  weekdayLabel: string
  weekdayHours: string
  weekendLabel: string
  weekendHours: string
  menu: { starters: MenuItem[]; mains: MenuItem[]; desserts: MenuItem[]; drinks: MenuItem[] }
  popularDishes: PopularDish[]
  gallery: GalleryImage[]
}

const defaultContent: SiteContent = {
  restaurantName: 'Addis Table',
  heroTagline: 'Authentic Ethiopian Kitchen & Café',
  heroSubtitle: 'Where every meal is a journey through the heart of Ethiopia — shared with warmth, spice, and belonging.',
  aboutTitle: 'A Taste of Home, Shared with the World',
  aboutP1: "Founded in 2010 in the heart of Addis Ababa, Addis Table brings the rich culinary traditions of Ethiopia and the Horn of Africa to your table. Our chefs craft every dish with heritage spice blends, hand-sourced ingredients, and the warmest hospitality you'll find anywhere.",
  aboutP2: 'From the smoky warmth of our injera to the delicate ritual of our coffee ceremony, every visit is a celebration of culture, community, and nourishment.',
  stat1n: '14+', stat1l: 'Years of Excellence',
  stat2n: '60+', stat2l: 'Heritage Dishes',
  stat3n: '50K+', stat3l: 'Happy Guests',
  address: '42 Bole Road, Addis Ababa, Ethiopia',
  phone: '+251 911 234 567',
  email: 'hello@addistable.com',
  weekdayLabel: 'Monday – Friday',
  weekdayHours: '11:00 AM – 10:00 PM',
  weekendLabel: 'Saturday – Sunday',
  weekendHours: '10:00 AM – 11:00 PM',
  menu: {
    starters: [
      { id: 's1', name: 'Sambusa', desc: 'Crispy fried pastry filled with spiced lentils and onion', price: '80 ETB' },
      { id: 's2', name: 'Fatira', desc: 'Flaky griddle flatbread served with honey and spiced butter', price: '70 ETB' },
      { id: 's3', name: 'Kategna', desc: 'Toasted injera brushed with berbere and niter kibbeh', price: '65 ETB' },
      { id: 's4', name: 'Buticha', desc: 'Smooth chickpea dip with lemon, garlic, and jalapeño', price: '75 ETB', badge: 'Vegan' },
      { id: 's5', name: 'Gomen Kitfo', desc: 'Minced collard greens sautéed with mitmita and warm spices', price: '90 ETB' },
    ],
    mains: [
      { id: 'm1', name: 'Doro Wat', desc: 'Slow-simmered chicken leg in rich berbere sauce with spiced boiled eggs', price: '320 ETB', badge: "Chef's Pick" },
      { id: 'm2', name: 'Tibs Firfir', desc: 'Prime beef sautéed with rosemary, jalapeño, and torn injera', price: '280 ETB' },
      { id: 'm3', name: 'Kitfo', desc: 'Ethiopian steak tartare, mildly spiced with mitmita and herb butter', price: '310 ETB' },
      { id: 'm4', name: 'Shiro Wat', desc: 'Velvety ground chickpea stew with garlic and berbere', price: '180 ETB', badge: 'Vegan' },
      { id: 'm5', name: 'Beyaynetu', desc: 'Seven-way vegetarian platter on fresh injera', price: '220 ETB', badge: 'Vegan' },
      { id: 'm6', name: 'Zilzil Tibs', desc: 'Strips of tender beef pan-fried with onion, tomato, and spices', price: '290 ETB' },
    ],
    desserts: [
      { id: 'd1', name: 'Yemarina Yewotet Dabo', desc: 'Spiced honey bread with cinnamon, raisins, and cardamom', price: '90 ETB' },
      { id: 'd2', name: 'Firfir Leb Leb', desc: 'Sweet torn injera soaked in honey and spiced cottage cheese', price: '85 ETB' },
      { id: 'd3', name: 'Baklava Habesha', desc: 'Layered phyllo with nuts and tej honey syrup', price: '95 ETB' },
      { id: 'd4', name: 'Genfo Dessert', desc: 'Warm porridge sweetened with honey and topped with spiced butter', price: '75 ETB' },
    ],
    drinks: [
      { id: 'dr1', name: 'Ethiopian Coffee', desc: 'Single-origin Yirgacheffe, freshly roasted and brewed to order', price: '60 ETB', badge: 'Signature' },
      { id: 'dr2', name: 'Tej', desc: 'Traditional Ethiopian honey wine, aged in-house — dry or sweet', price: '110 ETB' },
      { id: 'dr3', name: 'Fresh Juice', desc: 'Seasonal mango, avocado, or papaya — or layered rainbow juice', price: '80 ETB' },
      { id: 'dr4', name: 'Spiced Chai', desc: 'Black tea brewed with cardamom, ginger, cloves, and milk', price: '55 ETB' },
      { id: 'dr5', name: 'Shamita', desc: 'Barley grain drink, lightly fermented and sweetly refreshing', price: '70 ETB' },
    ],
  },
  popularDishes: [
    { id: 'p1', name: 'Doro Wat', desc: 'Slow-simmered chicken in rich berbere sauce with spiced eggs and niter kibbeh', price: '320 ETB', img: 'https://images.unsplash.com/photo-1519699788450-ad34386a3bfc?w=600&h=400&fit=crop&auto=format', tag: "Chef's Pick" },
    { id: 'p2', name: 'Tibs Firfir', desc: 'Sautéed prime beef with rosemary, jalapeño and torn injera in spiced butter', price: '280 ETB', img: 'https://images.unsplash.com/photo-1674649203068-e9fd9c4a5620?w=600&h=400&fit=crop&auto=format', tag: 'Most Loved' },
    { id: 'p3', name: 'Beyaynetu Platter', desc: 'A colorful spread of seven vegetarian wats on a bed of sourdough injera', price: '220 ETB', img: 'https://images.unsplash.com/photo-1639664342827-2d68822c55c9?w=600&h=400&fit=crop&auto=format', tag: 'Vegetarian' },
    { id: 'p4', name: 'Buna Ceremony', desc: 'Traditional Ethiopian coffee ceremony — three rounds, roasted and brewed tableside', price: '120 ETB', img: 'https://images.unsplash.com/photo-1631166092772-d07aed54b9a0?w=600&h=400&fit=crop&auto=format', tag: 'Signature' },
  ],
  gallery: [
    { id: 'g1', src: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&h=600&fit=crop&auto=format', alt: 'Warm restaurant interior' },
    { id: 'g2', src: 'https://images.unsplash.com/photo-1519699788450-ad34386a3bfc?w=600&h=400&fit=crop&auto=format', alt: 'Beef stew dish' },
    { id: 'g3', src: 'https://images.unsplash.com/photo-1631166092772-d07aed54b9a0?w=600&h=400&fit=crop&auto=format', alt: 'Ethiopian coffee ceremony' },
    { id: 'g4', src: 'https://images.unsplash.com/photo-1639664342827-2d68822c55c9?w=600&h=600&fit=crop&auto=format', alt: 'Traditional food platter' },
    { id: 'g5', src: 'https://images.unsplash.com/photo-1667388969250-1c7220bf3f37?w=800&h=400&fit=crop&auto=format', alt: 'Restaurant dining area' },
    { id: 'g6', src: 'https://images.unsplash.com/photo-1608500218861-01091cdc501e?w=600&h=400&fit=crop&auto=format', alt: 'Soup in white bowl' },
    { id: 'g7', src: 'https://images.unsplash.com/photo-1560130934-590b85fc08e7?w=600&h=800&fit=crop&auto=format', alt: 'Restaurant corner seating' },
    { id: 'g8', src: 'https://images.unsplash.com/photo-1630861412757-d9743d318312?w=600&h=400&fit=crop&auto=format', alt: 'Chef preparing dish' },
  ],
}

function load(): SiteContent {
  try {
    const raw = localStorage.getItem('addistable_content')
    if (raw) return { ...defaultContent, ...JSON.parse(raw) }
  } catch {}
  return defaultContent
}

interface AppCtx {
  lang: Lang
  setLang: (l: Lang) => void
  content: SiteContent
  setContent: (c: SiteContent) => void
  isAdmin: boolean
  login: (pw: string) => boolean
  logout: () => void
}

const Ctx = createContext<AppCtx | null>(null)

export function AppProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>('en')
  const [content, setContentState] = useState<SiteContent>(load)
  const [isAdmin, setIsAdmin] = useState(() => localStorage.getItem('addistable_admin') === '1')

  const setContent = (c: SiteContent) => {
    setContentState(c)
    localStorage.setItem('addistable_content', JSON.stringify(c))
  }

  const login = (pw: string) => {
    if (pw === 'admin123') {
      setIsAdmin(true)
      localStorage.setItem('addistable_admin', '1')
      return true
    }
    return false
  }

  const logout = () => {
    setIsAdmin(false)
    localStorage.removeItem('addistable_admin')
  }

  return (
    <Ctx.Provider value={{ lang, setLang, content, setContent, isAdmin, login, logout }}>
      {children}
    </Ctx.Provider>
  )
}

export function useApp() {
  const ctx = useContext(Ctx)
  if (!ctx) throw new Error('useApp outside AppProvider')
  return ctx
}
