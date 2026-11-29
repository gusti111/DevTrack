import { useMemo, useState } from 'react'
import type { FormEvent, ReactNode } from 'react'
import {
  Activity, ArrowDownRight, ArrowUpRight, Bell, Boxes, ChevronDown,
  CircleHelp, Download, LayoutDashboard, MoreHorizontal,
  Package, Plus, Search, Settings2, SlidersHorizontal, Sparkles,
  Tags, TrendingUp, Users, Warehouse, AlertTriangle, Menu, X
} from 'lucide-react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis
} from 'recharts'

type Product = {
  id: number
  name: string
  sku: string
  category: string
  stock: number
  price: number
  status: 'In stock' | 'Low stock' | 'Out of stock'
  initials: string
  tone: string
}

const initialProducts: Product[] = [
  { id: 1, name: 'Studio Headphones', sku: 'AUD-2048', category: 'Electronics', stock: 128, price: 89, status: 'In stock', initials: 'SH', tone: 'violet' },
  { id: 2, name: 'Everyday Backpack', sku: 'BAG-1032', category: 'Accessories', stock: 8, price: 64, status: 'Low stock', initials: 'EB', tone: 'amber' },
  { id: 3, name: 'Ceramic Desk Lamp', sku: 'HOM-0871', category: 'Home & Living', stock: 54, price: 42, status: 'In stock', initials: 'CL', tone: 'blue' },
  { id: 4, name: 'Wireless Keyboard', sku: 'TEC-3320', category: 'Electronics', stock: 0, price: 75, status: 'Out of stock', initials: 'WK', tone: 'green' },
  { id: 5, name: 'Minimalist Water Bottle', sku: 'ACC-1109', category: 'Accessories', stock: 32, price: 28, status: 'In stock', initials: 'WB', tone: 'rose' },
]

const movement = [
  { day: 'Mon', incoming: 42, outgoing: 24 }, { day: 'Tue', incoming: 56, outgoing: 31 },
  { day: 'Wed', incoming: 38, outgoing: 27 }, { day: 'Thu', incoming: 72, outgoing: 43 },
  { day: 'Fri', incoming: 49, outgoing: 35 }, { day: 'Sat', incoming: 85, outgoing: 52 },
  { day: 'Sun', incoming: 62, outgoing: 39 },
]

const money = (value: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(value)

function App() {
  const [products, setProducts] = useState(initialProducts)
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All categories')
  const [activeNav, setActiveNav] = useState('Overview')
  const [mobileOpen, setMobileOpen] = useState(false)
  const [showForm, setShowForm] = useState(false)
  const [newName, setNewName] = useState('')
  const [newSku, setNewSku] = useState('')

  const filtered = useMemo(() => products.filter(product => {
    const matchesQuery = `${product.name} ${product.sku}`.toLowerCase().includes(query.toLowerCase())
    const matchesCategory = category === 'All categories' || product.category === category
    return matchesQuery && matchesCategory
  }), [products, query, category])

  const totalUnits = products.reduce((sum, product) => sum + product.stock, 0)
  const lowStock = products.filter(product => product.stock > 0 && product.stock <= 10).length
  const outOfStock = products.filter(product => product.stock === 0).length

  function addProduct(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const cleanName = newName.trim()
    const cleanSku = newSku.trim().toUpperCase()
    if (!cleanName || !cleanSku || products.some(product => product.sku === cleanSku)) return
    setProducts(current => [...current, {
      id: Math.max(0, ...current.map(product => product.id)) + 1,
      name: cleanName, sku: cleanSku, category: 'Uncategorized', stock: 0,
      price: 0, status: 'Out of stock', initials: cleanName.slice(0, 2).toUpperCase(), tone: 'blue'
    }])
    setNewName('')
    setNewSku('')
    setShowForm(false)
  }

  const nav = [
    { label: 'Overview', icon: LayoutDashboard },
    { label: 'Products', icon: Package, count: String(products.length) },
    { label: 'Categories', icon: Tags },
    { label: 'Inventory', icon: Warehouse },
    { label: 'Reports', icon: TrendingUp },
  ]

  return (
    <div className="app-shell">
      <aside className={`sidebar ${mobileOpen ? 'sidebar-open' : ''}`}>
        <div className="brand">
          <div className="brand-mark"><Boxes size={20} /></div>
          <span>catalog<span className="brand-light">ops</span></span>
          <button className="mobile-close icon-button" onClick={() => setMobileOpen(false)} aria-label="Close navigation"><X size={18}/></button>
        </div>
        <div className="workspace-switch">
          <div className="workspace-avatar">G</div>
          <div className="workspace-copy"><strong>Gusty Workspace</strong><span>Free workspace</span></div>
          <ChevronDown size={15} className="muted-icon"/>
        </div>
        <div className="nav-label">WORKSPACE</div>
        <nav className="main-nav" aria-label="Main navigation">
          {nav.map(item => {
            const Icon = item.icon
            return <button key={item.label} className={`nav-item ${activeNav === item.label ? 'active' : ''}`} onClick={() => { setActiveNav(item.label); setMobileOpen(false) }}>
              <Icon size={17}/><span>{item.label}</span>{item.count && <small>{item.count}</small>}
            </button>
          })}
        </nav>
        <div className="nav-label management-label">MANAGEMENT</div>
        <nav className="main-nav" aria-label="Management navigation">
          <button className="nav-item" onClick={() => setActiveNav('Team')}><Users size={17}/><span>Team members</span></button>
          <button className="nav-item" onClick={() => setActiveNav('Settings')}><Settings2 size={17}/><span>Settings</span></button>
        </nav>
        <div className="sidebar-bottom">
          <div className="help-card"><div className="help-icon"><CircleHelp size={17}/></div><strong>Need a hand?</strong><p>Explore the workspace guide to get started.</p><button onClick={() => alert('Documentation is being prepared.')}>Open guide <ArrowUpRight size={13}/></button></div>
          <div className="profile-row"><div className="profile-avatar">GF</div><div className="profile-copy"><strong>Gusty Faqikh</strong><span>Administrator</span></div><MoreHorizontal size={18} className="muted-icon"/></div>
        </div>
      </aside>

      {mobileOpen && <button className="scrim" onClick={() => setMobileOpen(false)} aria-label="Close menu"/>}

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb"><button className="mobile-menu icon-button" onClick={() => setMobileOpen(true)} aria-label="Open navigation"><Menu size={19}/></button><span>Workspace</span><span className="crumb-slash">/</span><strong>{activeNav}</strong></div>
          <div className="top-actions"><div className="status-pill"><span/> All systems normal</div><button className="icon-button notification" aria-label="Notifications"><Bell size={18}/><i/></button><div className="top-avatar">GF</div></div>
        </header>

        <div className="page-wrap">
          <section className="welcome-row">
            <div><div className="eyebrow"><Sparkles size={13}/> YOUR OPERATIONS, IN FOCUS</div><h1>{activeNav === 'Overview' ? 'Good afternoon, Gusty' : activeNav}</h1><p className="page-subtitle">{activeNav === 'Overview' ? 'Here’s what’s happening across your product catalog today.' : `Manage your ${activeNav.toLowerCase()} workspace.`}</p></div>
            <div className="welcome-actions"><button className="secondary-button" onClick={() => alert('Report export will be available after data integration.')}><Download size={15}/> Export report</button><button className="primary-button" onClick={() => setShowForm(true)}><Plus size={16}/> Add product</button></div>
          </section>

          <section className="metric-grid" aria-label="Inventory summary">
            <Metric title="Total products" value={String(products.length).padStart(2, '0')} change="+12.8%" note="vs. last month" icon={<Package size={18}/>} trend="up"/>
            <Metric title="Total stock units" value={totalUnits.toLocaleString()} change="+8.2%" note="vs. last month" icon={<Boxes size={18}/>} trend="up"/>
            <Metric title="Low stock alerts" value={String(lowStock).padStart(2, '0')} change="Needs attention" note="At or below 10 units" icon={<AlertTriangle size={18}/>} trend="warning"/>
            <Metric title="Out of stock" value={String(outOfStock).padStart(2, '0')} change="Requires restock" note="Currently unavailable" icon={<Activity size={18}/>} trend="neutral"/>
          </section>

          <section className="content-grid">
            <div className="panel chart-panel">
              <div className="panel-heading"><div><h2>Inventory movement</h2><p>Incoming and outgoing stock activity</p></div><button className="select-button" onClick={() => alert('Showing the last 7 days in this demo.')}>Last 7 days <ChevronDown size={14}/></button></div>
              <div className="chart-legend"><span><i className="legend-in"/> Stock in</span><span><i className="legend-out"/> Stock out</span></div>
              <div className="chart-wrap"><ResponsiveContainer width="100%" height="100%"><AreaChart data={movement} margin={{ top: 10, right: 5, left: -22, bottom: 0 }}><defs><linearGradient id="incomingFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#6c8cff" stopOpacity={0.22}/><stop offset="100%" stopColor="#6c8cff" stopOpacity={0}/></linearGradient><linearGradient id="outgoingFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#36c5a0" stopOpacity={0.15}/><stop offset="100%" stopColor="#36c5a0" stopOpacity={0}/></linearGradient></defs><CartesianGrid stroke="#263247" strokeDasharray="3 5" vertical={false}/><XAxis dataKey="day" tick={{ fill: '#8290a5', fontSize: 11 }} axisLine={false} tickLine={false} dy={10}/><YAxis tick={{ fill: '#8290a5', fontSize: 11 }} axisLine={false} tickLine={false}/><Tooltip contentStyle={{ background: '#111d2e', border: '1px solid #29374c', borderRadius: 10, color: '#edf3ff', fontSize: 12 }}/><Area type="monotone" dataKey="incoming" name="Stock in" stroke="#7b96ff" strokeWidth={2.4} fill="url(#incomingFill)"/><Area type="monotone" dataKey="outgoing" name="Stock out" stroke="#36c5a0" strokeWidth={2.4} fill="url(#outgoingFill)"/></AreaChart></ResponsiveContainer></div>
            </div>
            <div className="panel alert-panel"><div className="panel-heading"><div><h2>Stock health</h2><p>Current inventory status</p></div><button className="icon-button" aria-label="More stock health options"><MoreHorizontal size={19}/></button></div><div className="health-total"><strong>{totalUnits.toLocaleString()}</strong><span>units across all products</span></div><div className="health-bar"><i style={{width: `${Math.max(0, (products.filter(p => p.stock > 10).length / Math.max(products.length, 1)) * 100)}%`}}/><i style={{width: `${(lowStock / Math.max(products.length, 1)) * 100}%`}}/><i style={{width: `${(outOfStock / Math.max(products.length, 1)) * 100}%`}}/></div><div className="health-legend"><div><span className="dot healthy"/>Healthy stock<strong>{products.filter(p => p.stock > 10).length}</strong></div><div><span className="dot low"/>Low stock<strong>{lowStock}</strong></div><div><span className="dot empty"/>Out of stock<strong>{outOfStock}</strong></div></div><div className="alert-note"><AlertTriangle size={16}/><span><strong>{lowStock + outOfStock} items</strong> need your attention.</span></div></div>
          </section>

          <section className="panel products-panel">
            <div className="panel-heading products-heading"><div><h2>Product catalog</h2><p>A quick view of your recently updated products</p></div><button className="text-button" onClick={() => setActiveNav('Products')}>View all products <ArrowUpRight size={14}/></button></div>
            <div className="table-toolbar"><div className="search-box"><Search size={16}/><input value={query} onChange={event => setQuery(event.target.value)} placeholder="Search products or SKU..." aria-label="Search products"/></div><label className="filter-select"><SlidersHorizontal size={15}/><select value={category} onChange={event => setCategory(event.target.value)} aria-label="Filter by category"><option>All categories</option><option>Electronics</option><option>Accessories</option><option>Home & Living</option><option>Uncategorized</option></select></label></div>
            <div className="table-scroll"><table><thead><tr><th>PRODUCT</th><th>SKU</th><th>CATEGORY</th><th>STOCK</th><th>PRICE</th><th>STATUS</th><th/></tr></thead><tbody>{filtered.map(product => <tr key={product.id}><td><div className="product-cell"><div className={`product-thumb ${product.tone}`}>{product.initials}</div><strong>{product.name}</strong></div></td><td className="sku-cell">{product.sku}</td><td>{product.category}</td><td className="stock-cell">{product.stock} <span>units</span></td><td>{money(product.price)}</td><td><span className={`status-badge ${product.status.toLowerCase().replaceAll(' ', '-')}`}><i/>{product.status}</span></td><td><button className="row-more icon-button" aria-label={`More actions for ${product.name}`} onClick={() => alert(`${product.name} · ${product.sku}`)}><MoreHorizontal size={17}/></button></td></tr>)}</tbody></table>{filtered.length === 0 && <div className="empty-state">No products match your search.</div>}</div>
            <div className="table-footer"><span>Showing <strong>{filtered.length}</strong> of <strong>{products.length}</strong> products</span><span className="demo-label">DEMO DATA</span></div>
          </section>
          <footer className="page-footer"><span>© 2026 CatalogOps. Built for clarity and control.</span><span><span className="footer-live"/> Demo workspace · Data is stored locally in this session</span></footer>
        </div>
      </main>

      {showForm && <div className="modal-backdrop" role="presentation" onMouseDown={event => { if (event.target === event.currentTarget) setShowForm(false) }}><form className="modal" onSubmit={addProduct}><div className="modal-heading"><div><span className="eyebrow">CATALOG MANAGEMENT</span><h2>Add a product</h2></div><button type="button" className="icon-button" onClick={() => setShowForm(false)} aria-label="Close dialog"><X size={18}/></button></div><label>Product name<input required autoFocus value={newName} onChange={event => setNewName(event.target.value)} placeholder="e.g. Wireless Mouse"/></label><label>SKU<input required value={newSku} onChange={event => setNewSku(event.target.value)} placeholder="e.g. TEC-1001"/></label><p className="form-hint">New products start with zero stock. Inventory can be recorded in the inventory module.</p><div className="modal-actions"><button type="button" className="secondary-button" onClick={() => setShowForm(false)}>Cancel</button><button className="primary-button" type="submit"><Plus size={15}/> Create product</button></div></form></div>}
    </div>
  )
}

function Metric({ title, value, change, note, icon, trend }: { title: string; value: string; change: string; note: string; icon: ReactNode; trend: 'up' | 'warning' | 'neutral' }) {
  return <div className="metric-card"><div className="metric-top"><span>{title}</span><div className="metric-icon">{icon}</div></div><div className="metric-value">{value}</div><div className={`metric-foot ${trend}`}>{trend === 'up' ? <ArrowUpRight size={14}/> : trend === 'warning' ? <AlertTriangle size={13}/> : <ArrowDownRight size={14}/>}<strong>{change}</strong><span>{note}</span></div></div>
}

export default App