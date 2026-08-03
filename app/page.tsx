'use client'

import { useState, useEffect } from 'react'

/* ============================================================================
   ICONS — 20px inline SVG set (no emoji icons)
   ========================================================================== */
type IconProps = { size?: number }
const I = {
  Bolt: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
    </svg>
  ),
  Windows: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 5.5 10.5 4.4v7.1H3V5.5Zm0 13L10.5 19.6v-7H3v6ZM11.5 4.25 21 3v8.5h-9.5v-7.25Zm0 15.5L21 21v-8.5h-9.5v7.25Z" />
    </svg>
  ),
  Globe: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.7 2.5 15.3 0 18M12 3c-2.5 2.7-2.5 15.3 0 18" />
    </svg>
  ),
  Tag: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12V4a1 1 0 0 1 1-1h8l9 9-9 9-9-9Z" />
      <circle cx="7.5" cy="7.5" r="1.5" fill="currentColor" />
    </svg>
  ),
  Gamepad: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 11h4M8 9v4M15 11h.01M18 13h.01" />
      <rect x="2" y="6" width="20" height="12" rx="4" />
    </svg>
  ),
  Star: ({ size = 14 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2 15 9l7.5.6-5.7 4.9 1.8 7.3L12 17.8 5.4 21.8l1.8-7.3L1.5 9.6 9 9l3-7Z" />
    </svg>
  ),
  Cart: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="9" cy="20" r="1.4" /><circle cx="18" cy="20" r="1.4" />
      <path d="M2 3h3l2.2 12.4a1 1 0 0 0 1 .8h9.3a1 1 0 0 0 1-.8L21 7H6" />
    </svg>
  ),
  Check: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m4 12 5 5L20 6" />
    </svg>
  ),
  Verified: ({ size = 16 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="m12 1 2.6 1.9 3.2-.2 1 3 2.7 1.7-1 3 1 3-2.7 1.7-1 3-3.2-.2L12 23l-2.6-1.9-3.2.2-1-3L2.5 16.6l1-3-1-3 2.7-1.7 1-3 3.2.2L12 1Z" fill="currentColor" />
      <path d="m8 12 2.6 2.6L16 9" stroke="var(--surface-1)" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ),
  Shield: ({ size = 22 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 2 4 5v6c0 5 3.4 8.6 8 11 4.6-2.4 8-6 8-11V5l-8-3Z" />
      <path d="m9 12 2 2 4-4" />
    </svg>
  ),
  Headset: ({ size = 22 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 13v-1a8 8 0 0 1 16 0v1" />
      <rect x="2" y="13" width="4" height="6" rx="1.5" /><rect x="18" y="13" width="4" height="6" rx="1.5" />
      <path d="M20 19a4 4 0 0 1-4 4h-2" />
    </svg>
  ),
  Truck: ({ size = 22 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 6h11v9H3zM14 9h4l3 3v3h-7z" /><circle cx="7" cy="18" r="1.6" /><circle cx="17" cy="18" r="1.6" />
    </svg>
  ),
  Chevron: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m6 9 6 6 6-6" />
    </svg>
  ),
  ChevronRight: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m9 6 6 6-6 6" />
    </svg>
  ),
  Search: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="11" cy="11" r="7" /><path d="m20 20-3.2-3.2" />
    </svg>
  ),
  Close: ({ size = 20 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 6 18 18M18 6 6 18" />
    </svg>
  ),
  Info: ({ size = 16 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 8h.01" />
    </svg>
  ),
  Crown: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M3 7l4 4 5-6 5 6 4-4-2 12H5L3 7Z" />
    </svg>
  ),
  Play: ({ size = 16 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 4v16l14-8L6 4Z" />
    </svg>
  ),
  Heart: ({ size = 22 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 20.5 4.2 12.6a4.6 4.6 0 0 1 6.5-6.5l1.3 1.3 1.3-1.3a4.6 4.6 0 0 1 6.5 6.5L12 20.5Z" />
    </svg>
  ),
  Warn: ({ size = 18 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3 2.5 20h19L12 3Z" /><path d="M12 10v4M12 17h.01" />
    </svg>
  ),
  Ban: ({ size = 16 }: IconProps) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9" /><path d="m5.6 5.6 12.8 12.8" />
    </svg>
  ),
}

/* ============================================================================
   DATA — realistic AAA placeholder content
   ========================================================================== */
const PRODUCT = {
  title: 'Aetherbound: Ashes of the Vanguard',
  publisher: 'Nebular Interactive',
  developer: 'Ronin Forge Studios',
  released: 'March 14, 2025',
  score: 4.7,
  reviews: 12480,
}

const FACTS = [
  { icon: <I.Windows />, label: 'Platform', value: 'Steam' },
  { icon: <I.Globe />, label: 'Region', value: 'Global' },
  { icon: <I.Gamepad />, label: 'Genre', value: 'Action RPG' },
  { icon: <I.Bolt />, label: 'Delivery', value: 'Instant' },
]

const EDITIONS = [
  { id: 'standard', name: 'Standard Edition', desc: 'Base game + preorder skin', from: '27.49' },
  { id: 'deluxe', name: 'Deluxe Edition', desc: 'Base game, season pass & artbook', from: '44.90' },
]

type Seller = {
  name: string
  initials: string
  verified: boolean
  rating: number
  sales: string
  now: string
  was: string
  discount: number
  subNow: string
  subWas: string
}

const SELLERS: Seller[] = [
  { name: 'PrimeKeys Global', initials: 'PK', verified: true, rating: 4.9, sales: '148k', now: '27.49', was: '59.99', discount: 54, subNow: '25.19', subWas: '59.99' },
  { name: 'VaultGaming', initials: 'VG', verified: true, rating: 4.8, sales: '92k', now: '28.10', was: '59.99', discount: 53, subNow: '25.90', subWas: '59.99' },
  { name: 'NexusDigital', initials: 'ND', verified: true, rating: 4.7, sales: '61k', now: '28.99', was: '59.99', discount: 52, subNow: '26.49', subWas: '59.99' },
  { name: 'KeyForge Store', initials: 'KF', verified: true, rating: 4.6, sales: '44k', now: '29.75', was: '59.99', discount: 50, subNow: '27.20', subWas: '59.99' },
  { name: 'AtlasKeys', initials: 'AK', verified: false, rating: 4.4, sales: '18k', now: '30.40', was: '59.99', discount: 49, subNow: '28.00', subWas: '59.99' },
  { name: 'ByteBazaar', initials: 'BB', verified: true, rating: 4.5, sales: '33k', now: '31.20', was: '59.99', discount: 48, subNow: '28.60', subWas: '59.99' },
  { name: 'QuantumKeys', initials: 'QK', verified: false, rating: 4.2, sales: '9.4k', now: '32.90', was: '59.99', discount: 45, subNow: '30.10', subWas: '59.99' },
  { name: 'PixelVault', initials: 'PV', verified: true, rating: 4.6, sales: '27k', now: '33.50', was: '59.99', discount: 44, subNow: '30.75', subWas: '59.99' },
]

const FEATURED: Seller = {
  name: 'Playwid Direct', initials: 'PD', verified: true, rating: 5.0, sales: '2.1M', now: '26.49', was: '59.99', discount: 56, subNow: '23.99', subWas: '59.99',
}

const FEATURES = [
  { t: 'A living Vanguard frontier', d: 'Explore six hand-crafted regions that react to your choices and the passage of in-world seasons.' },
  { t: 'Weave-based combat', d: 'Chain melee, ranged and elemental Aether abilities into fluid, high-skill combos.' },
  { t: 'Deep gear crafting', d: 'Salvage relics and reforge weapons with over 240 modifiable affixes.' },
  { t: 'Branching narrative', d: 'Twenty-plus companion arcs with meaningful, permanent consequences.' },
  { t: 'Seamless co-op', d: 'Drop into a friend’s campaign at any point with shared progression.' },
  { t: 'Endgame Ascension trials', d: 'Rotating modifiers and leaderboard ladders keep the grind fresh.' },
  { t: '4K / HDR + ray tracing', d: 'Built on the Forge Engine 3 with uncapped framerate support.' },
]

const STEPS = [
  <>Purchase your key from a verified Playwid seller and receive it <strong>instantly</strong> in your email and library.</>,
  <>Download and install the <strong>Steam</strong> client, then sign in to your account.</>,
  <>Open Steam, click <strong>Games → Activate a Product on Steam</strong> and enter your key.</>,
  <>The title is added to your library — install and play once the download completes.</>,
]

const LANGUAGES = ['English', 'French', 'Italian', 'German', 'Spanish', 'Polish', 'Portuguese-BR', 'Russian', 'Japanese', 'Korean', 'Simplified Chinese', 'Turkish', 'Arabic']

const RELATED = [
  { t: 'Starfall Requiem', p: 'Steam · Global', old: '59.99', now: '34.99', disc: 41 },
  { t: 'Ironclad Dynasty II', p: 'Steam · Global', old: '49.99', now: '19.99', disc: 60 },
  { t: 'Hollow Meridian', p: 'Epic · Global', old: '39.99', now: '24.49', disc: 38 },
  { t: 'Vanguard: Prelude', p: 'Steam · Global', old: '19.99', now: '9.99', disc: 50 },
  { t: 'Ashen Covenant', p: 'Steam · EU', old: '54.99', now: '29.90', disc: 45 },
  { t: 'Nova Drifters', p: 'Steam · Global', old: '33.99', now: '14.99', disc: 55 },
  { t: 'Riftbreaker Saga', p: 'Xbox · Global', old: '59.99', now: '39.99', disc: 33 },
]

const COUNTRIES = [
  { code: 'US', name: 'United States', ok: true },
  { code: 'GB', name: 'United Kingdom', ok: true },
  { code: 'DE', name: 'Germany', ok: true },
  { code: 'FR', name: 'France', ok: true },
  { code: 'JP', name: 'Japan', ok: true },
  { code: 'BR', name: 'Brazil', ok: true },
  { code: 'AE', name: 'United Arab Emirates', ok: true },
  { code: 'RU', name: 'Russia', ok: false },
  { code: 'CN', name: 'China', ok: false },
  { code: 'SY', name: 'Syria', ok: false },
]

const REGIONS = [
  { flag: '🌍', label: 'Global (Worldwide)' },
  { flag: '🇪🇺', label: 'Europe' },
  { flag: '🇺🇸', label: 'North America' },
  { flag: '🇬🇧', label: 'United Kingdom' },
]

  const SCREENSHOTS = 6

/* Small reusable star renderer */
function Stars({ value }: { value: number }) {
  return (
    <span className="stars" aria-label={`${value} out of 5 stars`}>
      {[0, 1, 2, 3, 4].map((i) => (
        <span key={i} className={i < Math.round(value) ? '' : 'star-empty'}>
          <I.Star />
        </span>
      ))}
    </span>
  )
}

/* ============================================================================
   PAGE
   ========================================================================== */
export default function Page() {
  const [edition, setEdition] = useState('standard')
  const [priceRow, setPriceRow] = useState<'sub' | 'standard'>('standard')
  const [region, setRegion] = useState(REGIONS[0].label)
  const [sort, setSort] = useState('price-asc')
  const [showCountries, setShowCountries] = useState(false)
  const [notesOpen, setNotesOpen] = useState(false)
  const [lightbox, setLightbox] = useState<number | string | null>(null)
  const [videoIframe, setVideoIframe] = useState(false)
  const [query, setQuery] = useState('')

  useEffect(() => {
    if (!showCountries && lightbox === null) return
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setShowCountries(false)
        setLightbox(null)
        setVideoIframe(false)
      }
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [showCountries, lightbox])

  const filteredCountries = COUNTRIES.filter(
    (c) => c.name.toLowerCase().includes(query.toLowerCase()) || c.code.toLowerCase().includes(query.toLowerCase()),
  )

  return (
    <>
      {/* HEADER */}
      <header className="site-header">
        <div className="inner">
          <a href="#" className="brand" aria-label="Playwid home">
            <span className="brand-mark"><I.Bolt size={18} /></span>
            Playwid
          </a>
          <div className="header-search" role="search">
            <I.Search />
            <span>Search 40,000+ games, keys & top-ups…</span>
          </div>
          <div className="header-actions">
            <button className="btn btn-ghost btn-sm">Sign in</button>
            <button className="btn-icon" aria-label="View cart"><I.Cart /></button>
          </div>
        </div>
      </header>

      <div className="page">
        {/* BREADCRUMB */}
        <nav className="breadcrumb" aria-label="Breadcrumb">
          <a href="#">Home</a>
          <span className="sep" aria-hidden="true">/</span>
          <a href="#">PC Games</a>
          <span className="sep" aria-hidden="true">/</span>
          <a href="#">Action RPG</a>
          <span className="sep" aria-hidden="true">/</span>
          <span className="current">{PRODUCT.title}</span>
        </nav>

        {/* MOBILE PROMO STRIP */}
        <button className="promo-strip" type="button">
          <span className="ps-ic" aria-hidden="true"><I.Tag size={15} /></span>
          <span className="ps-text">
            Use code <strong>PLAYWID5</strong> for an extra 5% off
          </span>
          <span className="ps-chev" aria-hidden="true"><I.Chevron size={16} /></span>
        </button>

        <div className="layout">
          {/* ============ MAIN CONTENT ============ */}
          <main className="content">
            {/* HERO */}
            <section className="hero" aria-labelledby="product-title">
              <div className="cover">
                <span className="badge badge-accent cover-tag">
                  <I.Bolt size={13} /> Instant delivery
                </span>
                <img src="/placeholder.svg?height=520&width=390" alt={`${PRODUCT.title} cover art`} />
                <button
                  className="cover-play"
                  onClick={() => setLightbox('video')}
                  aria-label="Watch official trailer"
                >
                  <I.Play size={24} />
                </button>
              </div>
              <div className="hero-body">
                <div className="hero-tags">
                  <span className="badge badge-neutral"><I.Windows size={13} /> Steam Key</span>
                  <span className="badge badge-neutral"><I.Globe size={13} /> Global</span>
                  <span className="badge badge-success">In stock · 8 offers</span>
                </div>
                <h1 id="product-title" className="display-xl text-balance">{PRODUCT.title}</h1>
                <div className="rating-row">
                  <Stars value={PRODUCT.score} />
                  <span className="rating-score tabular">{PRODUCT.score.toFixed(1)}</span>
                  <span className="muted rr-reviews">{PRODUCT.reviews.toLocaleString('en-US')} verified reviews</span>
                  <a className="rr-link" href="#reviews">{PRODUCT.reviews.toLocaleString('en-US')} reviews</a>
                  <span className="sep rr-sep" aria-hidden="true">·</span>
                  <span className="muted rr-pub">by {PRODUCT.publisher}</span>
                </div>
                <div className="facts-grid">
                  {FACTS.map((f) => (
                    <div className="fact" key={f.label}>
                      <span className="icon-tile" aria-hidden="true">{f.icon}</span>
                      <span className="fact-meta">
                        <span className="fact-label">{f.label}</span>
                        <span className="fact-value">{f.value}</span>
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <button className="wishlist-heart" type="button" aria-label="Add to wishlist">
                <I.Heart />
              </button>
            </section>

            {/* MOBILE FACTS — full-width list rows (mobile only) */}
            <section className="mobile-facts" aria-label="Product facts">
              <div className="mfacts-card card">
                <div className="mfact">
                  <span className="mf-tile ok" aria-hidden="true"><I.Check size={16} /></span>
                  <span className="mf-meta">
                    <span className="mf-label">Can be activated in</span>
                    <span className="mf-value">United States</span>
                  </span>
                  <button className="mf-info" type="button" aria-label="Activation info" onClick={() => setShowCountries(true)}><I.Info size={15} /></button>
                </div>
                <div className="mfact">
                  <span className="mf-tile neutral" aria-hidden="true"><I.Globe size={16} /></span>
                  <span className="mf-meta">
                    <span className="mf-label">Region</span>
                    <span className="mf-value">Global</span>
                  </span>
                  <button className="mf-info" type="button" aria-label="Region info" onClick={() => setShowCountries(true)}><I.Info size={15} /></button>
                </div>
                <div className="mfact">
                  <span className="mf-tile accent" aria-hidden="true"><I.Windows size={16} /></span>
                  <span className="mf-meta">
                    <span className="mf-label">Platform</span>
                    <span className="mf-value">Steam</span>
                  </span>
                </div>
                <div className="mfact">
                  <span className="mf-tile neutral" aria-hidden="true"><I.Gamepad size={16} /></span>
                  <span className="mf-meta">
                    <span className="mf-label">Works on</span>
                    <span className="mf-value">Windows</span>
                  </span>
                </div>
              </div>

              {/* Important notes warning row */}
              <div className={`notes-row${notesOpen ? ' open' : ''}`}>
                <button className="notes-head" type="button" aria-expanded={notesOpen} onClick={() => setNotesOpen((v) => !v)}>
                  <span className="notes-ic" aria-hidden="true"><I.Warn size={16} /></span>
                  <span className="notes-title">See important notes (1)</span>
                  <span className={`notes-chev${notesOpen ? ' up' : ''}`} aria-hidden="true"><I.Chevron size={16} /></span>
                </button>
                {notesOpen && (
                  <p className="notes-body">
                    This is a Steam key for the Global region. VPN activation is not required, but the key
                    cannot be activated in restricted territories. Check the region list before purchase.
                  </p>
                )}
              </div>
            </section>

            {/* REGION + EDITION SELECTORS */}
            <section className="section sec-selectors" aria-label="Region and edition">
              <div className="selectors">
                <div>
                  <div className="field-label">
                    <span>Activation region</span>
                    <button type="button" onClick={() => setShowCountries(true)}>Restrictions</button>
                  </div>
                  <label className="select">
                    <span className="flag" aria-hidden="true">{REGIONS.find((r) => r.label === region)?.flag}</span>
                    <select
                      value={region}
                      onChange={(e) => setRegion(e.target.value)}
                      aria-label="Select activation region"
                      style={{ all: 'unset', flex: 1, cursor: 'pointer' }}
                    >
                      {REGIONS.map((r) => (
                        <option key={r.label} value={r.label} style={{ color: '#000' }}>{r.label}</option>
                      ))}
                    </select>
                    <span className="chev" aria-hidden="true"><I.Chevron /></span>
                  </label>
                </div>
                <div>
                  <div className="field-label"><span>Edition</span></div>
                  <div className="edition-grid" role="radiogroup" aria-label="Choose edition">
                    {EDITIONS.map((e) => (
                      <button
                        type="button"
                        key={e.id}
                        role="radio"
                        aria-checked={edition === e.id}
                        className="edition-card"
                        onClick={() => setEdition(e.id)}
                      >
                        <span className="radio-dot" aria-hidden="true" />
                        <span className="edition-meta">
                          <span className="name">{e.name}</span>
                          <span className="desc">{e.desc}</span>
                          <span className="from">${e.from} <small>/ from</small></span>
                        </span>
                      </button>
                    ))}
                  </div>
                  <label className="select mobile-edition-select">
                    <select
                      value={edition}
                      onChange={(e) => setEdition(e.target.value)}
                      aria-label="Select edition"
                      style={{ all: 'unset', flex: 1, cursor: 'pointer' }}
                    >
                      {EDITIONS.map((e) => (
                        <option key={e.id} value={e.id} style={{ color: '#000' }}>
                          {e.name} — from ${e.from}
                        </option>
                      ))}
                    </select>
                    <span className="chev" aria-hidden="true"><I.Chevron /></span>
                  </label>
                </div>
              </div>
            </section>

            {/* OFFERS */}
            <section className="section sec-offers" aria-labelledby="offers-title">
              <div className="section-head">
                <div>
                  <h2 id="offers-title" className="h2">Offers from sellers</h2>
                  <p className="sub">9 sellers competing · prices in USD, taxes calculated at checkout</p>
                </div>
                <div className="sort-control">
                  <label htmlFor="sort">Sort</label>
                  <select id="sort" value={sort} onChange={(e) => setSort(e.target.value)}>
                    <option value="price-asc">Lowest price</option>
                    <option value="rating">Seller rating</option>
                    <option value="sales">Most sales</option>
                  </select>
                </div>
              </div>

              <div className="offers">
                {/* Featured */}
                <div className="offer featured">
                  <span className="ribbon"><I.Crown /> Playwid&apos;s Choice</span>
                  <div className="seller">
                    <span className="avatar">{FEATURED.initials}</span>
                    <span className="seller-meta">
                      <span className="seller-name">
                        <span className="name-text">{FEATURED.name}</span>
                        <span className="badge-verified" title="Verified seller"><I.Verified /></span>
                      </span>
                      <span className="seller-sub">
                        <Stars value={FEATURED.rating} />
                        <span className="tabular">{FEATURED.rating.toFixed(1)}</span>
                        <span className="dot" aria-hidden="true">·</span>
                        <span>{FEATURED.sales} sales</span>
                      </span>
                    </span>
                  </div>
                  <div className="offer-prices">
                    <span className="offer-price-col">
                      <span className="top">
                        <span className="price-was tabular">${FEATURED.was}</span>
                        <span className="discount-pill">-{FEATURED.discount}%</span>
                      </span>
                      <span className="price-now accent tabular">${FEATURED.now}</span>
                      <span className="price-label">Standard</span>
                    </span>
                    <span className="offer-price-col">
                      <span className="top"><span className="badge badge-accent"><I.Crown size={12} /> Plus</span></span>
                      <span className="price-now tabular">${FEATURED.subNow}</span>
                      <span className="price-label">Subscriber</span>
                    </span>
                  </div>
                  <div className="offer-actions">
                    <button className="btn-icon" aria-label={`Add ${FEATURED.name} offer to cart`}><I.Cart /></button>
                    <button className="btn btn-primary">Buy now</button>
                  </div>
                </div>

                {/* Seller rows */}
                {SELLERS.map((s) => (
                  <article className="offer" key={s.name}>
                    <div className="seller">
                      <span className="avatar">{s.initials}</span>
                      <span className="seller-meta">
                        <span className="seller-name">
                          <span className="name-text">{s.name}</span>
                          {s.verified && (
                            <span className="badge-verified" title="Verified seller"><I.Verified /></span>
                          )}
                        </span>
                        <span className="seller-sub">
                          <Stars value={s.rating} />
                          <span className="tabular">{s.rating.toFixed(1)}</span>
                          <span className="dot" aria-hidden="true">·</span>
                          <span>{s.sales} sales</span>
                        </span>
                      </span>
                    </div>
                    <div className="offer-prices">
                      <span className="offer-price-col">
                        <span className="top">
                          <span className="price-was tabular">${s.was}</span>
                          <span className="discount-pill">-{s.discount}%</span>
                        </span>
                        <span className="price-now tabular">${s.now}</span>
                        <span className="price-label">Standard</span>
                      </span>
                      <span className="offer-price-col">
                        <span className="top"><span className="badge badge-neutral"><I.Crown size={12} /> Plus</span></span>
                        <span className="price-now tabular">${s.subNow}</span>
                        <span className="price-label">Subscriber</span>
                      </span>
                    </div>
                    <div className="offer-actions">
                      <button className="btn-icon" aria-label={`Add ${s.name} offer to cart`}><I.Cart /></button>
                      <button className="btn btn-secondary">Buy now</button>
                    </div>
                  </article>
                ))}
              </div>

              <div style={{ marginBlockStart: 16, textAlign: 'center' }}>
                <button className="btn btn-ghost">Load more offers</button>
              </div>
            </section>

            {/* FREQUENTLY BOUGHT TOGETHER */}
            <section className="section" aria-labelledby="fbt-title">
              <div className="section-head">
                <h2 id="fbt-title" className="h2">Frequently bought together</h2>
              </div>
              <div className="bundle">
                {[
                  { name: PRODUCT.title, price: '27.49', img: '/placeholder.svg?height=128&width=96' },
                  { name: 'Season Pass', price: '18.99', img: '/placeholder.svg?height=128&width=96' },
                  { name: '5000 Aether Coins', price: '9.99', img: '/placeholder.svg?height=128&width=96' },
                ].map((b, i) => (
                  <div key={b.name} style={{ display: 'contents' }}>
                    {i > 0 && <span className="bundle-plus" aria-hidden="true">+</span>}
                    <figure className="bundle-item">
                      <span className="bundle-thumb"><img src={b.img || '/placeholder.svg'} alt={b.name} /></span>
                      <figcaption className="b-name">{b.name}</figcaption>
                      <span className="b-price tabular">${b.price}</span>
                    </figure>
                  </div>
                ))}
                <div className="bundle-total">
                  <span className="price-block start">
                    <span className="price-label">Bundle total</span>
                    <span className="price-now accent tabular">$56.47</span>
                  </span>
                  <button className="btn btn-primary"><I.Cart size={18} /> Add all 3</button>
                </div>
              </div>
            </section>

            {/* DESCRIPTION */}
            <section className="section prose" aria-labelledby="desc-title">
              <div className="section-head"><h2 id="desc-title" className="h2">About this game</h2></div>
              <p>
                {PRODUCT.title} is a sprawling single-player and co-op action RPG set on the dying frontier of the
                Vanguard — a shattered continent where the last free cities cling to the fading light of the Aether.
                As a Wardbearer, you inherit a fragment of that power and must decide whether to hoard it, share it,
                or burn it all to the ground.
              </p>
              <p>
                Combat is fast, deliberate and deeply customizable. Weave together melee stances, ranged volleys and
                elemental Aether abilities to shred enemies in stylish, high-skill combos, then reforge your loot with
                hundreds of affixes to chase the perfect build. Every region reacts to the choices you make, and
                seasons pass whether you are ready or not.
              </p>
              <p>
                Play solo across a 40-hour campaign, or drop seamlessly into a friend&apos;s world with shared
                progression. When the credits roll, the rotating Ascension trials and leaderboard ladders keep the
                Vanguard alive for hundreds of hours more.
              </p>
            </section>

            {/* KEY FEATURES */}
            <section className="section" aria-labelledby="feat-title">
              <div className="section-head"><h2 id="feat-title" className="h2">Key features</h2></div>
              <ul className="feature-list">
                {FEATURES.map((f) => (
                  <li className="feature" key={f.t}>
                    <span className="ic" aria-hidden="true"><I.Check size={18} /></span>
                    <span>
                      <span className="ft">{f.t}</span>
                      <span className="fd">{f.d}</span>
                    </span>
                  </li>
                ))}
              </ul>
            </section>

            {/* MEDIA */}
            <section className="section sec-shots" aria-labelledby="shots-title">
              <div className="section-head"><h2 id="shots-title" className="h2">Media</h2></div>
              <div className="shots">
                {/* TRAILER — 2x2 grid (left, spans 2 rows) */}
                <button
                  className="shot trailer"
                  onClick={() => setLightbox('video')}
                  aria-label="Open official trailer in lightbox"
                >
                  <img src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg" alt="Official trailer thumbnail" />
                  <span className="trailer-scrim" aria-hidden="true" />
                  <span className="trailer-play" aria-hidden="true"><I.Play size={24} /></span>
                  <span className="trailer-badge" aria-hidden="true">Official Trailer</span>
                </button>
                
                {/* SCREENSHOTS — mosaic layout: 2 on right (row 1-2), then 3 below */}
                {Array.from({ length: Math.min(SCREENSHOTS, 5) }).map((_, i) => {
                  const isLastVisible = i === Math.min(SCREENSHOTS, 5) - 1 && SCREENSHOTS > 5;
                  return (
                    <button
                      key={i}
                      className={`shot${isLastVisible ? ' with-overlay' : ''}`}
                      onClick={() => setLightbox(`image-${i}`)}
                      aria-label={isLastVisible ? `View all ${SCREENSHOTS} screenshots` : `Open screenshot ${i + 1} in lightbox`}
                    >
                      <img src={`/placeholder.svg?height=360&width=640`} alt={`Gameplay screenshot ${i + 1}`} />
                      {isLastVisible && SCREENSHOTS > 5 && (
                        <span className="shot-overlay" aria-hidden="true">+{SCREENSHOTS - 5}</span>
                      )}
                    </button>
                  );
                })}
              </div>
            </section>

            {/* ACTIVATION */}
            <section className="section" aria-labelledby="act-title">
              <div className="section-head">
                <div>
                  <h2 id="act-title" className="h2">How to activate</h2>
                  <p className="sub">Steam · Global key</p>
                </div>
              </div>
              <ol className="steps">
                {STEPS.map((s, i) => (
                  <li className="step" key={i}>
                    <span className="step-num" aria-hidden="true" />
                    <p>{s}</p>
                  </li>
                ))}
              </ol>
            </section>

            {/* OTHER DETAILS */}
            <section className="section" aria-labelledby="det-title">
              <div className="section-head"><h2 id="det-title" className="h2">Other details</h2></div>
              <div className="details-grid">
                <div className="detail-row"><span className="k">Release date</span><span className="v">{PRODUCT.released}</span></div>
                <div className="detail-row"><span className="k">Platform</span><span className="v">Steam</span></div>
                <div className="detail-row"><span className="k">Publisher</span><span className="v">{PRODUCT.publisher}</span></div>
                <div className="detail-row"><span className="k">Developer</span><span className="v">{PRODUCT.developer}</span></div>
                <div className="detail-row"><span className="k">Genre</span><span className="v">Action RPG</span></div>
                <div className="detail-row"><span className="k">Age rating</span><span className="v">PEGI 18</span></div>
              </div>
              <div style={{ marginBlockStart: 18 }}>
                <span className="fact-label">Available languages · {LANGUAGES.length}</span>
                <div className="lang-chips">
                  {LANGUAGES.map((l) => (
                    <span className="badge badge-neutral" key={l}>{l}</span>
                  ))}
                </div>
              </div>
            </section>

            {/* RELATED CAROUSEL */}
            <section className="sec-related" aria-labelledby="rel-title">
              <div className="section-head" style={{ marginInline: 4 }}>
                <h2 id="rel-title" className="h2">Related products</h2>
                <button className="btn btn-ghost btn-sm">View all</button>
              </div>
              <div className="carousel">
                {RELATED.map((r) => (
                  <article className="related-card" key={r.t}>
                    <span className="thumb"><img src={`/placeholder.svg?height=320&width=240`} alt={r.t} /></span>
                    <div className="info">
                      <h3 className="r-name">{r.t}</h3>
                      <div className="r-plat">{r.p}</div>
                      <div className="r-pricing">
                        <span className="price-old tabular">${r.old}</span>
                        <div className="price-row">
                          <span className="price-now tabular">${r.now}</span>
                          <span className="discount-badge">-{r.disc}%</span>
                        </div>
                      </div>
                      <button className="btn btn-primary btn-sm btn-block">
                        <I.Cart size={14} /> Buy now
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </section>
          </main>

          {/* ============ STICKY SIDEBAR ============ */}
          <aside className="sidebar" aria-label="Purchase options">
            <div className="buybox">
              <div className="buybox-head">
                <span className="eyebrow">Best price</span>
                <span className="badge badge-success">-56% today</span>
              </div>

              <div className="price-choice" role="radiogroup" aria-label="Choose a price plan">
                <button
                  type="button"
                  role="radio"
                  aria-checked={priceRow === 'sub'}
                  className="choice-row"
                  onClick={() => setPriceRow('sub')}
                >
                  <span className="radio-dot" aria-hidden="true" />
                  <span className="choice-meta">
                    <span className="ct"><I.Crown size={15} /> Playwid Plus</span>
                    <span className="cd">Members save an extra 9%</span>
                    <span className="cr-eyebrow plus">Save 9% with <span className="ac">Plus</span></span>
                  </span>
                  <span className="choice-price">
                    <span className="cp-now accent tabular">$23.99</span>
                    <span className="cp-was tabular">$59.99</span>
                    <span className="cp-disc">-60%</span>
                  </span>
                </button>

                <button
                  type="button"
                  role="radio"
                  aria-checked={priceRow === 'standard'}
                  className="choice-row"
                  onClick={() => setPriceRow('standard')}
                >
                  <span className="radio-dot" aria-hidden="true" />
                  <span className="choice-meta">
                    <span className="ct">Standard price</span>
                    <span className="cd">No membership required</span>
                    <span className="cr-eyebrow">Lowest offer</span>
                  </span>
                  <span className="choice-price">
                    <span className="cp-now tabular">$26.49</span>
                    <span className="cp-was tabular">$59.99</span>
                    <span className="cp-disc">-56%</span>
                  </span>
                </button>
              </div>

              <p className="final-hint">
                <I.Info />
                <span className="fh-full">Price is not final — taxes are calculated at checkout.</span>
                <span className="fh-short">Price not final</span>
              </p>

              <div className="buybox-actions">
                <button className="btn-icon" aria-label="Add to cart"><I.Cart /></button>
                <button className="btn btn-primary btn-lg">Buy now</button>
              </div>
              <button className="btn btn-secondary btn-block">Add to cart</button>

              <div className="upsell">
                <span className="u-ic" aria-hidden="true"><I.Crown size={18} /></span>
                <span className="u-text">
                  <span className="u-title">Join Playwid Plus</span>
                  <span className="u-sub">Unlock member pricing on every order for $2.99/mo.</span>
                </span>
                <span className="u-chev" aria-hidden="true"><I.ChevronRight size={18} /></span>
              </div>

              <div className="trust-strip">
                <div className="trust-cell"><I.Truck /><div className="tt">Instant Delivery</div></div>
                <div className="trust-cell"><I.Headset /><div className="tt">24/7 Support</div></div>
                <div className="trust-cell"><I.Shield /><div className="tt">Verified Seller</div></div>
              </div>
            </div>

            <button className="offers-pill" onClick={() => document.getElementById('offers-title')?.scrollIntoView({ behavior: 'smooth' })}>
              <span className="op-left">
                <span className="op-count tabular">+8</span>
                <span>offers starting at</span>
              </span>
              <span className="op-price tabular">$27.49</span>
            </button>
          </aside>

          {/* SELLER CARD — visible on desktop only */}
          <aside className="seller-card">
            <div className="sc-header">
              <div className="sc-avatar" aria-hidden="true">{FEATURED.initials}</div>
              <div className="sc-name">{FEATURED.name}</div>
              <span className="sc-tick" aria-hidden="true"><I.Check size={14} /></span>
            </div>
            <div className="sc-row">
              <span className="sc-label">Rating</span>
              <span className="sc-value"><Stars value={FEATURED.rating} /> {FEATURED.rating}</span>
            </div>
            <div className="sc-row">
              <span className="sc-label">Sales</span>
              <span className="sc-value tabular">{FEATURED.sales}</span>
            </div>
            <a href="#" className="btn btn-secondary btn-sm btn-block">View store</a>
          </aside>
        </div>
      </div>

      {/* MOBILE STICKY BUY BAR */}
      <div className="mobile-buybar">
        <div className="mb-soldby">SOLD BY {FEATURED.name.toUpperCase()}</div>
        <div className="mb-choices" role="radiogroup" aria-label="Choose a price plan">
          <button
            type="button"
            role="radio"
            aria-checked={priceRow === 'sub'}
            className="mb-choice"
            onClick={() => setPriceRow('sub')}
          >
            <span className="mb-tag plus">Save 9% with Plus</span>
            <span className="mb-was-line">
              <span className="mb-was tabular">${FEATURED.subWas}</span>
              <span className="mb-disc">-60%</span>
            </span>
            <span className="mb-now tabular">${FEATURED.subNow}</span>
          </button>
          <button
            type="button"
            role="radio"
            aria-checked={priceRow === 'standard'}
            className="mb-choice"
            onClick={() => setPriceRow('standard')}
          >
            <span className="mb-tag">Lowest offer</span>
            <span className="mb-was-line">
              <span className="mb-was tabular">${FEATURED.was}</span>
              <span className="mb-disc">-{FEATURED.discount}%</span>
            </span>
            <span className="mb-now tabular">${FEATURED.now}</span>
          </button>
        </div>
        <button className="btn btn-primary btn-block"><I.Cart size={18} /> Add to cart</button>
        <span className="mb-note"><I.Info size={13} /> Price not final</span>
      </div>

      {/* COUNTRY RESTRICTIONS MODAL */}
      {showCountries && (
        <div className="overlay" onClick={() => setShowCountries(false)}>
          <div
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="country-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="modal-head">
              <div>
                <h2 id="country-modal-title" className="h3">Region restrictions</h2>
                <p className="sub" style={{ color: 'var(--text-3)', fontSize: '0.8rem' }}>Where this Global key can be activated</p>
              </div>
              <button className="btn-icon" aria-label="Close dialog" onClick={() => setShowCountries(false)}><I.Close /></button>
            </div>
            <div className="modal-body">
              <div className="modal-search">
                <I.Search />
                <input
                  type="text"
                  placeholder="Search country or code…"
                  aria-label="Search countries"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  autoFocus
                />
              </div>
              {filteredCountries.map((c) => (
                <div className="country-row" key={c.code}>
                  <img
                    src={`https://flagcdn.com/h20/${c.code.toLowerCase()}.png`}
                    alt={`${c.name} flag`}
                    className="c-flag"
                    loading="lazy"
                  />
                  <span className="c-code tabular">{c.code}</span>
                  <span className="c-name">{c.name}</span>
                  <span className={`c-chip badge ${c.ok ? 'badge-success' : 'badge-neutral'}`}>
                    {c.ok ? <><I.Check size={12} /> Supported</> : <><I.Close size={12} /> Not supported</>}
                  </span>
                </div>
              ))}
              {filteredCountries.length === 0 && (
                <p className="muted" style={{ textAlign: 'center', padding: '24px 0' }}>No countries match “{query}”.</p>
              )}
            </div>
          </div>
        </div>
      )}

      {/* SCREENSHOTS LIGHTBOX */}
      {lightbox !== null && (
        <div className="overlay" onClick={() => { setLightbox(null); setVideoIframe(false); }}>
          <figure className="lightbox-fig" role="dialog" aria-modal="true" aria-label={lightbox === 'video' ? 'Official trailer' : `Screenshot ${lightbox.toString().split('-')[1]}`} onClick={(e) => e.stopPropagation()}>
            <div className="lightbox-img">
              {lightbox === 'video' ? (
                videoIframe ? (
                  <iframe
                    width="100%"
                    height="100%"
                    src="https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1"
                    title="Official trailer"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    style={{ position: 'absolute', inset: 0, aspectRatio: '16/9' }}
                  />
                ) : (
                  <img 
                    src="https://img.youtube.com/vi/dQw4w9WgXcQ/maxresdefault.jpg"
                    alt="Official trailer thumbnail"
                    onLoad={() => setVideoIframe(true)}
                  />
                )
              ) : (
                <img src={`/placeholder.svg?height=608&width=1080`} alt={`Gameplay screenshot ${lightbox.toString().split('-')[1]}`} />
              )}
            </div>
            <figcaption className="lightbox-bar">
              <span>
                <I.Play size={14} /> {lightbox === 'video' ? 'Official Trailer' : `Screenshot ${parseInt(lightbox.toString().split('-')[1]!) + 1} / ${SCREENSHOTS}`}
              </span>
              <span className="lb-btns">
                {lightbox !== 'video' && (
                  <>
                    <button 
                      className="btn btn-secondary btn-sm" 
                      onClick={() => {
                        const currentIdx = parseInt(lightbox.toString().split('-')[1]!);
                        const newIdx = (currentIdx - 1 + SCREENSHOTS) % SCREENSHOTS;
                        setLightbox(`image-${newIdx}`);
                      }}
                    >
                      Previous
                    </button>
                    <button 
                      className="btn btn-secondary btn-sm" 
                      onClick={() => {
                        const currentIdx = parseInt(lightbox.toString().split('-')[1]!);
                        const newIdx = (currentIdx + 1) % SCREENSHOTS;
                        setLightbox(`image-${newIdx}`);
                      }}
                    >
                      Next
                    </button>
                  </>
                )}
                <button className="btn-icon" aria-label="Close lightbox" onClick={() => { setLightbox(null); setVideoIframe(false); }}><I.Close /></button>
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  )
}
