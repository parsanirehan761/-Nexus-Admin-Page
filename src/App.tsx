import { useEffect, useMemo, useState, type FormEvent } from 'react'
import {
  Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, ComposedChart,
  Line, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis,
} from 'recharts'
import {
  Activity, ArrowDown, ArrowLeft, ArrowRight, ArrowUpRight, Bell, Boxes,
  BriefcaseBusiness, CalendarDays, Check, ChevronDown, CircleHelp, Command, CreditCard,
  Download, Ellipsis, Eye, FileBarChart, Filter, LayoutDashboard, LifeBuoy,
  LogOut, Mail, Menu, MessageSquare, Moon, MoreHorizontal, Package, Plus,
  Search, Settings, ShoppingBag, ShoppingCart, SlidersHorizontal, Sun, Users,
  UserRound, X, Zap,
} from 'lucide-react'
import { BrowserRouter, Link, NavLink, Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Toaster, toast } from 'sonner'
import './App.css'

type User = { id: number; name: string; email: string; role: string; status: string; joined: string; spent: number; avatar: string }
type Product = { id: number; name: string; category: string; sku: string; price: number; stock: number; status: string; color: string }
type Order = { id: string; customer: string; email: string; product: string; date: string; amount: number; status: string; initials: string; color: string }
type PageKey = 'overview' | 'analytics' | 'users' | 'products' | 'orders' | 'customers' | 'messages' | 'notifications' | 'settings' | 'employees' | 'inventory' | 'reports' | 'help'

const initialUsers: User[] = [
  { id: 1, name: 'Olivia Rhye', email: 'olivia@untitledui.com', role: 'Admin', status: 'Active', joined: 'May 12, 2024', spent: 2450, avatar: 'OR' },
  { id: 2, name: 'Phoenix Baker', email: 'phoenix@untitledui.com', role: 'Customer', status: 'Active', joined: 'May 10, 2024', spent: 1830, avatar: 'PB' },
  { id: 3, name: 'Lana Steiner', email: 'lana@untitledui.com', role: 'Editor', status: 'Active', joined: 'May 08, 2024', spent: 980, avatar: 'LS' },
  { id: 4, name: 'Demi Wilkinson', email: 'demi@untitledui.com', role: 'Customer', status: 'Inactive', joined: 'May 06, 2024', spent: 420, avatar: 'DW' },
  { id: 5, name: 'Candice Wu', email: 'candice@untitledui.com', role: 'Manager', status: 'Active', joined: 'May 04, 2024', spent: 3200, avatar: 'CW' },
  { id: 6, name: 'Natali Craig', email: 'natali@untitledui.com', role: 'Customer', status: 'Suspended', joined: 'May 02, 2024', spent: 165, avatar: 'NC' },
  { id: 7, name: 'Drew Cano', email: 'drew@untitledui.com', role: 'Customer', status: 'Active', joined: 'Apr 29, 2024', spent: 1260, avatar: 'DC' },
  { id: 8, name: 'Orlando Diggs', email: 'orlando@untitledui.com', role: 'Editor', status: 'Active', joined: 'Apr 27, 2024', spent: 760, avatar: 'OD' },
]
const initialProducts: Product[] = [
  { id: 1, name: 'Wireless Headphones', category: 'Electronics', sku: 'WH-2049', price: 129, stock: 124, status: 'Active', color: 'purple' },
  { id: 2, name: 'Minimalist Watch', category: 'Accessories', sku: 'MW-1092', price: 249, stock: 8, status: 'Active', color: 'blue' },
  { id: 3, name: 'Everyday Backpack', category: 'Fashion', sku: 'EB-5501', price: 89, stock: 0, status: 'Out of stock', color: 'orange' },
  { id: 4, name: 'Desk Lamp Pro', category: 'Home & Living', sku: 'DL-3008', price: 74, stock: 52, status: 'Active', color: 'green' },
  { id: 5, name: 'Studio Microphone', category: 'Electronics', sku: 'SM-7291', price: 189, stock: 16, status: 'Active', color: 'pink' },
]
const initialOrders: Order[] = [
  { id: '#ORD-7249', customer: 'Olivia Rhye', email: 'olivia@untitledui.com', product: 'Wireless Headphones', date: 'May 20, 2024', amount: 129, status: 'Completed', initials: 'OR', color: 'lavender' },
  { id: '#ORD-7248', customer: 'Phoenix Baker', email: 'phoenix@untitledui.com', product: 'Minimalist Watch', date: 'May 20, 2024', amount: 249, status: 'Processing', initials: 'PB', color: 'peach' },
  { id: '#ORD-7247', customer: 'Lana Steiner', email: 'lana@untitledui.com', product: 'Everyday Backpack', date: 'May 19, 2024', amount: 89, status: 'Pending', initials: 'LS', color: 'blue' },
  { id: '#ORD-7246', customer: 'Demi Wilkinson', email: 'demi@untitledui.com', product: 'Desk Lamp Pro', date: 'May 19, 2024', amount: 74, status: 'Completed', initials: 'DW', color: 'mint' },
  { id: '#ORD-7245', customer: 'Candice Wu', email: 'candice@untitledui.com', product: 'Studio Microphone', date: 'May 18, 2024', amount: 189, status: 'Cancelled', initials: 'CW', color: 'pink' },
]
const revenueData = [
  { day: '01', revenue: 34, previous: 25 }, { day: '03', revenue: 42, previous: 31 },
  { day: '05', revenue: 37, previous: 29 }, { day: '07', revenue: 54, previous: 34 },
  { day: '09', revenue: 46, previous: 37 }, { day: '11', revenue: 63, previous: 41 },
  { day: '13', revenue: 50, previous: 38 }, { day: '15', revenue: 72, previous: 48 },
  { day: '17', revenue: 59, previous: 43 }, { day: '19', revenue: 81, previous: 56 },
  { day: '21', revenue: 68, previous: 49 }, { day: '23', revenue: 88, previous: 61 },
  { day: '25', revenue: 74, previous: 55 }, { day: '27', revenue: 96, previous: 66 },
  { day: '29', revenue: 84, previous: 59 }, { day: '31', revenue: 108, previous: 73 },
]
const salesData = [
  { month: 'Jan', current: 45, previous: 34 }, { month: 'Feb', current: 58, previous: 42 },
  { month: 'Mar', current: 49, previous: 38 }, { month: 'Apr', current: 72, previous: 51 },
  { month: 'May', current: 64, previous: 45 }, { month: 'Jun', current: 86, previous: 60 },
  { month: 'Jul', current: 76, previous: 52 }, { month: 'Aug', current: 95, previous: 68 },
  { month: 'Sep', current: 83, previous: 58 }, { month: 'Oct', current: 108, previous: 74 },
  { month: 'Nov', current: 94, previous: 65 }, { month: 'Dec', current: 122, previous: 82 },
]
const trafficData = [{ name: 'Organic', value: 42, color: '#7655f6' }, { name: 'Direct', value: 28, color: '#a18af9' }, { name: 'Social', value: 18, color: '#c4b8ff' }, { name: 'Referral', value: 12, color: '#e5e0ff' }]
const navigation: { heading: string; items: { key: PageKey; label: string; icon: typeof LayoutDashboard }[] }[] = [
  { heading: 'WORKSPACE', items: [{ key: 'overview', label: 'Overview', icon: LayoutDashboard }, { key: 'analytics', label: 'Analytics', icon: Activity }, { key: 'users', label: 'Users', icon: Users }, { key: 'products', label: 'Products', icon: Package }, { key: 'orders', label: 'Orders', icon: ShoppingCart }] },
  { heading: 'MANAGEMENT', items: [{ key: 'customers', label: 'Customers', icon: UserRound }, { key: 'employees', label: 'Employees', icon: BriefcaseBusiness }, { key: 'inventory', label: 'Inventory', icon: Boxes }, { key: 'reports', label: 'Reports', icon: FileBarChart }] },
  { heading: 'PREFERENCES', items: [{ key: 'messages', label: 'Messages', icon: MessageSquare }, { key: 'notifications', label: 'Notifications', icon: Bell }, { key: 'settings', label: 'Settings', icon: Settings }, { key: 'help', label: 'Help & Support', icon: LifeBuoy }] },
]
const pageNames: Record<PageKey, string> = { overview: 'Overview', analytics: 'Analytics', users: 'Users', products: 'Products', orders: 'Orders', customers: 'Customers', employees: 'Employees', inventory: 'Inventory', reports: 'Reports', messages: 'Messages', notifications: 'Notifications', settings: 'Settings', help: 'Help & Support' }

function useStoredState<T>(key: string, initial: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) as T : initial
    } catch (error) {
      console.error(`Unable to load ${key} from local storage`, error)
      return initial
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) }
    catch (error) { console.error(`Unable to save ${key} to local storage`, error) }
  }, [key, value])
  return [value, setValue] as const
}

function AppFrame() {
  const location = useLocation()
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [collapsed, setCollapsed] = useState(false)
  const [dark, setDark] = useStoredState('nexus-theme', false)
  const [users, setUsers] = useStoredState<User[]>('nexus-users', initialUsers)
  const [products, setProducts] = useStoredState<Product[]>('nexus-products', initialProducts)
  const [orders, setOrders] = useStoredState<Order[]>('nexus-orders', initialOrders)
  const [query, setQuery] = useState('')
  const [searchOpen, setSearchOpen] = useState(false)
  const [notificationOpen, setNotificationOpen] = useState(false)
  const [profileOpen, setProfileOpen] = useState(false)
  const [range, setRange] = useState('Last 30 days')
  const [notifications, setNotifications] = useStoredState('nexus-notifications', [
    { id: 1, title: 'New order received', detail: 'Order #ORD-7249 · 8 min ago', read: false },
    { id: 2, title: 'New user registered', detail: 'Olivia Rhye joined your workspace', read: false },
    { id: 3, title: 'Weekly report is ready', detail: 'Your report for May 13–19 is ready', read: true },
  ])
  const [conversations, setConversations] = useState([
    { name: 'Olivia Rhye', text: 'Thanks for the quick update!', time: '10:42 AM', initials: 'OR' },
    { name: 'Phoenix Baker', text: 'Could you share the invoice?', time: '9:18 AM', initials: 'PB' },
    { name: 'Candice Wu', text: 'The new collection looks great.', time: 'Yesterday', initials: 'CW' },
  ])
  const [message, setMessage] = useState('')
  const pathKey = (location.pathname.split('/')[1] || 'overview') as PageKey
  const activeKey = pageNames[pathKey] ? pathKey : 'overview'
  const searchResults = useMemo(() => {
    if (!query.trim()) return []
    const term = query.toLowerCase()
    return [
      ...users.filter((user) => `${user.name} ${user.email}`.toLowerCase().includes(term)).map((user) => ({ title: user.name, detail: user.email, to: '/users', kind: 'User' })),
      ...products.filter((product) => `${product.name} ${product.sku}`.toLowerCase().includes(term)).map((product) => ({ title: product.name, detail: product.sku, to: '/products', kind: 'Product' })),
      ...orders.filter((order) => `${order.id} ${order.customer}`.toLowerCase().includes(term)).map((order) => ({ title: order.id, detail: order.customer, to: '/orders', kind: 'Order' })),
    ].slice(0, 7)
  }, [query, users, products, orders])

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light'
  }, [dark])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); setSearchOpen(true) }
      if (event.key === 'Escape') { setSearchOpen(false); setNotificationOpen(false); setProfileOpen(false) }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const handleMessage = (event: FormEvent) => {
    event.preventDefault()
    if (!message.trim()) return
    setConversations([{ name: 'Olivia Rhye', text: message, time: 'Just now', initials: 'OR' }, ...conversations.slice(1)])
    setMessage('')
    toast.success('Message added to the demo conversation')
  }

  return (
    <div className={`app-shell ${collapsed ? 'sidebar-collapsed' : ''}`}>
      <aside className={`sidebar ${sidebarOpen ? 'mobile-open' : ''}`}>
        <Link to="/" className="brand" onClick={() => setSidebarOpen(false)}><span className="brand-mark"><Zap size={17} fill="currentColor" /></span><span className="brand-name">nexus<span>admin</span></span></Link>
        <button className="workspace-switch" onClick={() => toast('Workspace switcher is a demo control')}><span className="workspace-avatar">N</span><span className="workspace-copy"><strong>Nexus Studio</strong><small>Pro plan</small></span><ChevronDown size={15} /></button>
        <nav className="sidebar-nav" aria-label="Main navigation">
          {navigation.map((group) => <div className="nav-group" key={group.heading}>
            <p className="nav-heading">{group.heading}</p>
            {group.items.map(({ key, label, icon: Icon }) => <NavLink key={key} to={key === 'overview' ? '/' : `/${key}`} onClick={() => setSidebarOpen(false)} className={({ isActive }) => `nav-link ${isActive && activeKey === key ? 'active' : ''}`} title={collapsed ? label : undefined}><Icon size={18} strokeWidth={1.8} /><span>{label}</span>{key === 'messages' && <span className="nav-count">3</span>}</NavLink>)}
          </div>)}
        </nav>
        <div className="sidebar-bottom">
          <div className="upgrade-card"><div className="upgrade-icon"><Zap size={16} /></div><strong>Upgrade to Pro</strong><p>Get more insights and unlock your team's potential.</p><button onClick={() => toast.success('You are already viewing the Pro demo')}>Explore plans <ArrowRight size={14} /></button></div>
          <button className="sidebar-profile" onClick={() => setProfileOpen(!profileOpen)}><span className="avatar avatar-purple">AR</span><span className="profile-copy"><strong>Alex Rivera</strong><small>alex@nexus.studio</small></span><MoreHorizontal size={17} /></button>
        </div>
      </aside>
      {sidebarOpen && <button className="mobile-backdrop" aria-label="Close menu" onClick={() => setSidebarOpen(false)} />}
      <div className="main-column">
        <header className="topbar">
          <div className="topbar-left"><button className="icon-button mobile-menu" aria-label="Open menu" onClick={() => setSidebarOpen(true)}><Menu size={19} /></button><button className="icon-button collapse-button" aria-label="Toggle sidebar" onClick={() => setCollapsed(!collapsed)}><PanelIcon /></button><span className="breadcrumb-divider">/</span><span className="breadcrumb">{pageNames[activeKey]}</span></div>
          <div className="topbar-actions">
            <button className="search-trigger" onClick={() => setSearchOpen(true)}><Search size={16} /><span>Search anything...</span><kbd><Command size={11} /> K</kbd></button>
            <div className="popover-wrap"><button className="icon-button notification-button" aria-label="Notifications" onClick={() => setNotificationOpen(!notificationOpen)}><Bell size={18} /><i /></button>
              {notificationOpen && <div className="popover notification-popover"><div className="popover-header"><strong>Notifications</strong><button onClick={() => setNotifications(notifications.map((item) => ({ ...item, read: true })))}>Mark all read</button></div>{notifications.map((item) => <button className={`notification-item ${item.read ? '' : 'unread'}`} key={item.id} onClick={() => setNotifications(notifications.map((n) => n.id === item.id ? { ...n, read: true } : n))}><span className="notification-dot"><Bell size={15} /></span><span><b>{item.title}</b><small>{item.detail}</small></span></button>)}</div>}
            </div>
            <button className="icon-button theme-toggle" aria-label="Toggle theme" onClick={() => setDark(!dark)}>{dark ? <Sun size={18} /> : <Moon size={18} />}</button>
            <div className="popover-wrap"><button className="top-avatar" onClick={() => setProfileOpen(!profileOpen)}>AR</button>{profileOpen && <div className="popover profile-popover"><div className="profile-menu-head"><strong>Alex Rivera</strong><small>alex@nexus.studio</small></div><button onClick={() => { navigate('/settings'); setProfileOpen(false) }}><Settings size={15} /> Account settings</button><button onClick={() => toast('Demo session — no account is connected')}><LogOut size={15} /> Sign out</button></div>}</div>
          </div>
        </header>
        <main className="page-content">
          <Routes>
            <Route path="/" element={<OverviewPage orders={orders} range={range} setRange={setRange} navigate={navigate} />} />
            <Route path="/analytics" element={<AnalyticsPage range={range} setRange={setRange} />} />
            <Route path="/users" element={<ManagementPage kind="users" users={users} setUsers={setUsers} products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />} />
            <Route path="/products" element={<ManagementPage kind="products" users={users} setUsers={setUsers} products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />} />
            <Route path="/orders" element={<ManagementPage kind="orders" users={users} setUsers={setUsers} products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />} />
            <Route path="/customers" element={<ManagementPage kind="customers" users={users} setUsers={setUsers} products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />} />
            <Route path="/employees" element={<ManagementPage kind="employees" users={users} setUsers={setUsers} products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />} />
            <Route path="/inventory" element={<ManagementPage kind="inventory" users={users} setUsers={setUsers} products={products} setProducts={setProducts} orders={orders} setOrders={setOrders} />} />
            <Route path="/reports" element={<AnalyticsPage range={range} setRange={setRange} />} />
            <Route path="/messages" element={<MessagesPage conversations={conversations} message={message} setMessage={setMessage} onSend={handleMessage} />} />
            <Route path="/notifications" element={<NotificationsPage notifications={notifications} setNotifications={setNotifications} />} />
            <Route path="/settings" element={<SettingsPage dark={dark} setDark={setDark} />} />
            <Route path="/help" element={<HelpPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>
      </div>
      <AnimatePresence>{searchOpen && <SearchModal query={query} setQuery={setQuery} results={searchResults} close={() => { setSearchOpen(false); setQuery('') }} navigate={navigate} />}</AnimatePresence>
      <Toaster position="bottom-right" richColors />
    </div>
  )
}

function PanelIcon() { return <SlidersHorizontal size={17} /> }

function PageHeading({ eyebrow, title, description, actions }: { eyebrow?: string; title: string; description?: string; actions?: React.ReactNode }) {
  return <div className="page-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h1>{title}</h1>{description && <p>{description}</p>}</div>{actions && <div className="heading-actions">{actions}</div>}</div>
}

function RangeSelect({ range, setRange }: { range: string; setRange: (value: string) => void }) {
  return <label className="range-select"><CalendarDays size={15} /><select value={range} onChange={(event) => setRange(event.target.value)} aria-label="Date range"><option>Today</option><option>Last 7 days</option><option>Last 30 days</option><option>Last 90 days</option><option>This year</option></select><ChevronDown size={14} /></label>
}

function OverviewPage({ orders, range, setRange, navigate }: { orders: Order[]; range: string; setRange: (value: string) => void; navigate: (path: string) => void }) {
  return <>
    <PageHeading eyebrow="TUESDAY, MAY 21, 2024" title="Good morning, Alex 👋" description="Here's what's happening with your business today." actions={<><RangeSelect range={range} setRange={setRange} /><button className="button button-primary" onClick={() => navigate('/reports')}><Download size={15} /> Export report</button></>} />
    <section className="stats-grid">
      <StatCard title="Total revenue" value="$48,294" change="+12.8%" icon={CreditCard} tone="violet" series={[20, 27, 23, 34, 30, 42, 38, 51]} />
      <StatCard title="Total orders" value="2,845" change="+8.2%" icon={ShoppingBag} tone="blue" series={[20, 25, 22, 30, 26, 35, 32, 43]} />
      <StatCard title="Total customers" value="12,458" change="+15.4%" icon={Users} tone="green" series={[14, 21, 18, 28, 27, 36, 34, 48]} />
      <StatCard title="Conversion rate" value="3.68%" change="+2.4%" icon={Activity} tone="orange" series={[18, 22, 20, 27, 25, 32, 30, 38]} />
    </section>
    <section className="dashboard-grid">
      <article className="card revenue-card">
        <div className="card-heading"><div><h2>Revenue overview</h2><p>Track your revenue performance over time</p></div><button className="select-button" onClick={() => toast('Chart range follows the selected date range')}><span>Monthly</span><ChevronDown size={14} /></button></div>
        <div className="revenue-total"><strong>$48,294.00</strong><span className="positive"><ArrowUpRight size={14} /> 12.8%</span><small>vs. previous period</small></div>
        <div className="chart-area"><ResponsiveContainer width="100%" height="100%"><AreaChart data={revenueData} margin={{ top: 8, right: 4, left: -18, bottom: 0 }}><defs><linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#7857f7" stopOpacity={0.2} /><stop offset="95%" stopColor="#7857f7" stopOpacity={0} /></linearGradient></defs><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 5" /><XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} dy={10} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} tickFormatter={(value: number) => `$${value}k`} /><Tooltip content={<ChartTooltip prefix="$" suffix="k" />} /><Area type="monotone" dataKey="previous" stroke="#c6c2d3" strokeWidth={2} strokeDasharray="5 5" fill="transparent" name="Previous period" /><Area type="monotone" dataKey="revenue" stroke="#7857f7" strokeWidth={2.5} fill="url(#revenueFill)" name="This period" /></AreaChart></ResponsiveContainer></div>
        <div className="chart-legend"><span><i className="legend-dot violet-dot" /> This period</span><span><i className="legend-dot gray-dot" /> Previous period</span></div>
      </article>
      <article className="card traffic-card"><div className="card-heading"><div><h2>Traffic sources</h2><p>Where your visitors come from</p></div><button className="icon-button small-icon" aria-label="More options" onClick={() => toast('Traffic report options')}><Ellipsis size={18} /></button></div><div className="donut-wrap"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={trafficData} dataKey="value" nameKey="name" innerRadius={66} outerRadius={88} paddingAngle={4} stroke="none">{trafficData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, 'Sessions']} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>24.8k</strong><small>Sessions</small></div></div><div className="traffic-legend">{trafficData.map((item) => <div key={item.name}><span><i style={{ background: item.color }} />{item.name}</span><b>{item.value}%</b></div>)}</div></article>
      <article className="card sales-card"><div className="card-heading"><div><h2>Sales analytics</h2><p>Monthly revenue comparison</p></div><button className="select-button" onClick={() => toast('Showing 2024 sales data')}><span>2024</span><ChevronDown size={14} /></button></div><div className="sales-total"><strong>$284.6k</strong><span className="positive"><ArrowUpRight size={14} /> 9.6%</span></div><div className="bar-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={salesData} barGap={5} margin={{ top: 8, right: 0, left: -20, bottom: 0 }}><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} dy={8} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 10 }} tickFormatter={(v: number) => `$${v}`} /><Tooltip content={<ChartTooltip prefix="$" suffix="k" />} /><Bar dataKey="current" fill="#7958f7" radius={[4, 4, 0, 0]} name="2024" /><Bar dataKey="previous" fill="#e8e5f1" radius={[4, 4, 0, 0]} name="2023" /></BarChart></ResponsiveContainer></div></article>
      <article className="card activity-card"><div className="card-heading"><div><h2>Recent activity</h2><p>Stay up to date with your team</p></div><button className="text-button" onClick={() => navigate('/notifications')}>View all <ArrowRight size={14} /></button></div><ActivityList /></article>
    </section>
    <section className="card table-card overview-orders"><div className="card-heading"><div><h2>Recent orders</h2><p>You have {orders.length} recent orders</p></div><button className="button button-secondary button-sm" onClick={() => navigate('/orders')}>View all orders <ArrowRight size={14} /></button></div><OrdersTable orders={orders.slice(0, 5)} compact /></section>
    <footer className="page-footer"><span>© 2024 Nexus Admin. Demo data for preview purposes.</span><span>Made for teams that move fast <span className="footer-heart">✦</span></span></footer>
  </>
}

function StatCard({ title, value, change, icon: Icon, tone, series }: { title: string; value: string; change: string; icon: typeof Users; tone: string; series: number[] }) {
  return <motion.article className="card stat-card" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}><div className="stat-top"><span className={`stat-icon ${tone}`}><Icon size={18} /></span><button aria-label={`${title} options`} className="icon-button tiny-icon" onClick={() => toast(`${title} details are included in Analytics`)}><Ellipsis size={17} /></button></div><p>{title}</p><div className="stat-bottom"><strong>{value}</strong><svg viewBox="0 0 96 32" aria-hidden="true" className={`sparkline ${tone}`}><polyline points={series.map((n, i) => `${i * 13.5},${32 - n * 0.55}`).join(' ')} fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" /></svg></div><div className="stat-change"><span className="positive"><ArrowUpRight size={14} /> {change}</span><span>vs last month</span></div></motion.article>
}

function ChartTooltip({ active, payload, label, prefix = '', suffix = '' }: { active?: boolean; payload?: { name?: string; value?: string | number; color?: string }[]; label?: string; prefix?: string; suffix?: string }) {
  if (!active || !payload?.length) return null
  return <div className="chart-tooltip"><strong>{label}</strong>{payload.map((item, index) => <span key={`${item.name}-${index}`}><i style={{ background: item.color }} />{item.name}: {prefix}{item.value}{suffix}</span>)}</div>
}

function ActivityList() {
  const entries = [
    { icon: UserRound, tone: 'activity-purple', title: 'New user registered', detail: 'Olivia Rhye joined the workspace', time: '2m ago' },
    { icon: ShoppingCart, tone: 'activity-green', title: 'New order received', detail: 'Order #ORD-7249 · $129.00', time: '18m ago' },
    { icon: CreditCard, tone: 'activity-blue', title: 'Payment completed', detail: 'Payment from Phoenix Baker', time: '1h ago' },
    { icon: Package, tone: 'activity-orange', title: 'Product updated', detail: 'Wireless Headphones · Inventory', time: '3h ago' },
  ]
  return <div className="activity-list">{entries.map(({ icon: Icon, tone, title, detail, time }) => <div className="activity-row" key={title}><span className={`activity-icon ${tone}`}><Icon size={15} /></span><span className="activity-copy"><strong>{title}</strong><small>{detail}</small></span><time>{time}</time></div>)}</div>
}

function OrdersTable({ orders, compact = false, onStatusChange }: { orders: Order[]; compact?: boolean; onStatusChange?: (orderId: string, status: string) => void }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th>Order ID</th><th>Customer</th><th>Product</th><th>Date</th><th>Amount</th><th>Status</th>{!compact && <th>Action</th>}</tr></thead><tbody>{orders.map((order) => <tr key={order.id}><td className="order-id">{order.id}</td><td><div className="customer-cell"><span className={`avatar avatar-${order.color}`}>{order.initials}</span><span><strong>{order.customer}</strong><small>{order.email}</small></span></div></td><td>{order.product}</td><td>{order.date}</td><td className="amount-cell">${order.amount.toFixed(2)}</td><td>{onStatusChange ? <select className={`status-select status-${order.status.toLowerCase()}`} value={order.status} onChange={(event) => onStatusChange(order.id, event.target.value)} aria-label={`Status for ${order.id}`}><option>Pending</option><option>Processing</option><option>Completed</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option></select> : <StatusBadge status={order.status} />}</td>{!compact && <td><button className="icon-button tiny-icon" aria-label={`View ${order.id}`} onClick={() => toast(`Order ${order.id} detail view`)}><Eye size={16} /></button></td>}</tr>)}</tbody></table></div>
}

function StatusBadge({ status }: { status: string }) {
  return <span className={`status-badge status-${status.toLowerCase().replaceAll(' ', '-')}`}><i />{status}</span>
}

type ModuleProps = { kind: 'users' | 'products' | 'orders' | 'customers' | 'employees' | 'inventory'; users: User[]; setUsers: (users: User[]) => void; products: Product[]; setProducts: (products: Product[]) => void; orders: Order[]; setOrders: (orders: Order[]) => void }
function ManagementPage({ kind, users, setUsers, products, setProducts, orders, setOrders }: ModuleProps) {
  const [search, setSearch] = useState('')
  const [filter, setFilter] = useState('All')
  const [modal, setModal] = useState(false)
  const [selected, setSelected] = useState<number[]>([])
  const [page, setPage] = useState(1)
  const title = kind === 'inventory' ? 'Inventory' : kind === 'employees' ? 'Employees' : kind === 'customers' ? 'Customers' : kind[0].toUpperCase() + kind.slice(1)
  const dataset = kind === 'products' || kind === 'inventory'
    ? products
    : kind === 'orders'
      ? orders
      : kind === 'customers'
        ? users.filter((user) => user.role === 'Customer')
        : kind === 'employees'
          ? users.filter((user) => user.role !== 'Customer')
          : users
  const filtered = dataset.filter((item) => {
    const text = JSON.stringify(item).toLowerCase()
    const status = 'status' in item ? item.status : ''
    return text.includes(search.toLowerCase()) && (filter === 'All' || status === filter)
  })
  const displayed = filtered.slice((page - 1) * 6, page * 6)
  const addRecord = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const form = new FormData(event.currentTarget)
    if (kind === 'products' || kind === 'inventory') {
      const name = String(form.get('name')).trim()
      const price = Number(form.get('price'))
      const stock = Number(form.get('stock'))
      if (!name || !Number.isFinite(price) || !Number.isFinite(stock)) { toast.error('Enter valid product details'); return }
      setProducts([{ id: Date.now(), name, category: String(form.get('category')), sku: `NX-${Date.now().toString().slice(-5)}`, price, stock, status: stock ? 'Active' : 'Out of stock', color: 'purple' }, ...products])
    } else {
      const name = String(form.get('name')).trim()
      const email = String(form.get('email')).trim()
      if (!name || !email.includes('@')) { toast.error('Enter a name and a valid email address'); return }
      setUsers([{ id: Date.now(), name, email, role: String(form.get('role')), status: 'Active', joined: new Date().toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }), spent: 0, avatar: name.split(' ').map((part) => part[0]).join('').slice(0, 2).toUpperCase() }, ...users])
    }
    setModal(false)
    toast.success(`${kind === 'products' || kind === 'inventory' ? 'Product' : 'User'} created`)
  }
  const deleteSelected = () => {
    if (!selected.length) { toast('Select at least one row first'); return }
    if (!window.confirm(`Delete ${selected.length} selected record(s)? This cannot be undone.`)) return
    if (kind === 'products' || kind === 'inventory') setProducts(products.filter((item) => !selected.includes(item.id)))
    else if (kind !== 'orders') setUsers(users.filter((item) => !selected.includes(item.id)))
    setSelected([])
    toast.success('Selected records deleted')
  }
  const exportCsv = () => {
    if (!filtered.length) { toast.error('There is no data to export'); return }
    const headers = Object.keys(filtered[0])
    const csv = [headers.join(','), ...filtered.map((row) => headers.map((header) => `"${String((row as unknown as Record<string, unknown>)[header] ?? '').replaceAll('"', '""')}"`).join(','))].join('\n')
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }))
    const anchor = document.createElement('a')
    anchor.href = url; anchor.download = `${kind}.csv`; anchor.click(); URL.revokeObjectURL(url)
    toast.success('CSV downloaded')
  }
  return <>
    <PageHeading eyebrow="NEXUS / WORKSPACE" title={title} description={kind === 'orders' ? 'Track, manage, and fulfill your customer orders.' : kind === 'products' || kind === 'inventory' ? 'Manage your catalog and keep stock moving.' : 'Manage access, profiles, and activity across your workspace.'} actions={<><button className="button button-secondary" onClick={exportCsv}><Download size={15} /> Export CSV</button>{kind !== 'orders' && <button className="button button-primary" onClick={() => setModal(true)}><Plus size={16} /> Add {kind === 'products' || kind === 'inventory' ? 'product' : kind === 'customers' ? 'customer' : 'user'}</button>}</>} />
    <section className="mini-stats">{(kind === 'products' || kind === 'inventory' ? [{ label: 'Total products', value: products.length, icon: Package }, { label: 'Active products', value: products.filter((p) => p.status === 'Active').length, icon: Check }, { label: 'Low stock', value: products.filter((p) => p.stock > 0 && p.stock < 10).length, icon: ArrowDown }, { label: 'Out of stock', value: products.filter((p) => !p.stock).length, icon: Boxes }] : kind === 'orders' ? [{ label: 'All orders', value: orders.length, icon: ShoppingCart }, { label: 'Completed', value: orders.filter((o) => o.status === 'Completed').length, icon: Check }, { label: 'Processing', value: orders.filter((o) => o.status === 'Processing').length, icon: Activity }, { label: 'Revenue', value: `$${orders.reduce((sum, o) => sum + o.amount, 0).toLocaleString()}`, icon: CreditCard }] : [{ label: `Total ${kind}`, value: dataset.length, icon: Users }, { label: 'Active', value: dataset.filter((record) => record.status === 'Active').length, icon: Check }, { label: 'New this month', value: '248', icon: ArrowUpRight }, { label: 'Inactive', value: dataset.filter((record) => record.status !== 'Active').length, icon: UserRound }]).map(({ label, value, icon: Icon }) => <div key={label} className="card mini-stat"><span className="stat-icon violet"><Icon size={17} /></span><div><small>{label}</small><strong>{value}</strong></div></div>)}</section>
    <section className="card table-card management-table"><div className="table-toolbar"><div><h2>All {title.toLowerCase()}</h2><span className="record-count">{filtered.length} records</span></div>    <div className="table-tools"><label className="table-search"><Search size={15} /><input placeholder={`Search ${title.toLowerCase()}...`} value={search} onChange={(event) => { setSearch(event.target.value); setPage(1) }} /></label><label className="filter-select"><Filter size={15} /><select value={filter} onChange={(event) => setFilter(event.target.value)} aria-label="Filter by status"><option>All</option><option>Active</option><option>Inactive</option><option>Suspended</option><option>Completed</option><option>Pending</option><option>Processing</option><option>Shipped</option><option>Delivered</option><option>Cancelled</option><option>Out of stock</option></select></label><button className="icon-button filter-button" aria-label="Filter options" onClick={() => toast('Use the status filter to refine this list')}><SlidersHorizontal size={16} /></button></div></div>
      <div className="bulk-toolbar"><span>{selected.length ? `${selected.length} selected` : 'Select rows for bulk actions'}</span><button className="text-button danger-text" onClick={deleteSelected}><X size={14} /> Delete selected</button></div>
      {kind === 'orders' ? <OrdersTable orders={displayed as Order[]} onStatusChange={(orderId, status) => { setOrders(orders.map((order) => order.id === orderId ? { ...order, status } : order)); toast.success(`${orderId} updated`) }} /> : (kind === 'products' || kind === 'inventory' ? <ProductsTable products={displayed as Product[]} selected={selected} setSelected={setSelected} onDelete={(id) => { if (window.confirm('Delete this product?')) { setProducts(products.filter((p) => p.id !== id)); toast.success('Product deleted') } }} /> : <UsersTable users={displayed as User[]} selected={selected} setSelected={setSelected} onDelete={(id) => { if (window.confirm('Delete this user?')) { setUsers(users.filter((u) => u.id !== id)); toast.success('User deleted') } }} />)}
      <div className="table-pagination"><span>Showing <strong>{filtered.length ? (page - 1) * 6 + 1 : 0}–{Math.min(page * 6, filtered.length)}</strong> of <strong>{filtered.length}</strong></span><div><button className="button button-secondary button-sm" disabled={page === 1} onClick={() => setPage(Math.max(1, page - 1))}><ArrowLeft size={14} /> Previous</button><button className="button button-secondary button-sm" disabled={page * 6 >= filtered.length} onClick={() => setPage(page + 1)}>Next <ArrowRight size={14} /></button></div></div>
    </section>
    {modal && <Modal title={`Add ${kind === 'products' || kind === 'inventory' ? 'product' : 'user'}`} close={() => setModal(false)}><form className="record-form" onSubmit={addRecord}>{kind === 'products' || kind === 'inventory' ? <><label>Product name<input name="name" placeholder="e.g. Studio headphones" required /></label><div className="form-row"><label>Category<select name="category"><option>Electronics</option><option>Fashion</option><option>Accessories</option><option>Home & Living</option><option>Software</option></select></label><label>Price<input name="price" type="number" min="0" step="0.01" required placeholder="0.00" /></label></div><label>Stock quantity<input name="stock" type="number" min="0" required placeholder="0" /></label></> : <><label>Full name<input name="name" required placeholder="e.g. Taylor Morgan" /></label><label>Email address<input name="email" type="email" required placeholder="name@company.com" /></label><label>Role<select name="role"><option>Customer</option><option>Admin</option><option>Manager</option><option>Editor</option></select></label></>}<div className="modal-actions"><button type="button" className="button button-secondary" onClick={() => setModal(false)}>Cancel</button><button type="submit" className="button button-primary"><Plus size={15} /> Create</button></div></form></Modal>}
  </>
}

function UsersTable({ users, selected, setSelected, onDelete }: { users: User[]; selected: number[]; setSelected: (ids: number[]) => void; onDelete: (id: number) => void }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th><input type="checkbox" aria-label="Select all users" checked={users.length > 0 && users.every((user) => selected.includes(user.id))} onChange={(event) => setSelected(event.target.checked ? [...new Set([...selected, ...users.map((u) => u.id)])] : selected.filter((id) => !users.some((u) => u.id === id)))} /></th><th>Name <ArrowDown size={12} /></th><th>Role</th><th>Status</th><th>Joined date</th><th>Total spent</th><th /></tr></thead><tbody>{users.map((user) => <tr key={user.id}><td><input type="checkbox" aria-label={`Select ${user.name}`} checked={selected.includes(user.id)} onChange={(event) => setSelected(event.target.checked ? [...selected, user.id] : selected.filter((id) => id !== user.id))} /></td><td><div className="customer-cell"><span className="avatar avatar-purple">{user.avatar}</span><span><strong>{user.name}</strong><small>{user.email}</small></span></div></td><td>{user.role}</td><td><StatusBadge status={user.status} /></td><td>{user.joined}</td><td className="amount-cell">${user.spent.toLocaleString()}</td><td><button className="icon-button tiny-icon" aria-label={`Delete ${user.name}`} onClick={() => onDelete(user.id)}><Ellipsis size={16} /></button></td></tr>)}</tbody></table>{users.length === 0 && <EmptyState title="No users found" description="Try adjusting your search or filters." />}</div>
}

function ProductsTable({ products, selected, setSelected, onDelete }: { products: Product[]; selected: number[]; setSelected: (ids: number[]) => void; onDelete: (id: number) => void }) {
  return <div className="table-scroll"><table className="data-table"><thead><tr><th><input type="checkbox" aria-label="Select all products" checked={products.length > 0 && products.every((product) => selected.includes(product.id))} onChange={(event) => setSelected(event.target.checked ? [...new Set([...selected, ...products.map((p) => p.id)])] : selected.filter((id) => !products.some((p) => p.id === id)))} /></th><th>Product</th><th>Category</th><th>SKU</th><th>Price</th><th>Stock</th><th>Status</th><th /></tr></thead><tbody>{products.map((product) => <tr key={product.id}><td><input type="checkbox" aria-label={`Select ${product.name}`} checked={selected.includes(product.id)} onChange={(event) => setSelected(event.target.checked ? [...selected, product.id] : selected.filter((id) => id !== product.id))} /></td><td><div className="product-cell"><span className={`product-thumb ${product.color}`}><Package size={18} /></span><strong>{product.name}</strong></div></td><td>{product.category}</td><td className="order-id">{product.sku}</td><td className="amount-cell">${product.price.toFixed(2)}</td><td><span className={product.stock < 10 ? 'low-stock' : ''}>{product.stock}</span></td><td><StatusBadge status={product.status} /></td><td><button className="icon-button tiny-icon" aria-label={`Delete ${product.name}`} onClick={() => onDelete(product.id)}><Ellipsis size={16} /></button></td></tr>)}</tbody></table>{products.length === 0 && <EmptyState title="No products found" description="Try another search or add your first product." />}</div>
}

function EmptyState({ title, description }: { title: string; description: string }) {
  return <div className="empty-state"><span><Package size={20} /></span><strong>{title}</strong><p>{description}</p></div>
}

function AnalyticsPage({ range, setRange }: { range: string; setRange: (value: string) => void }) {
  const exportReport = () => {
    const rows = ['Month,Revenue,Previous year', ...salesData.map((item) => `${item.month},${item.current * 1000},${item.previous * 1000}`)]
    const url = URL.createObjectURL(new Blob([rows.join('\n')], { type: 'text/csv;charset=utf-8' }))
    const link = document.createElement('a'); link.href = url; link.download = 'nexus-analytics.csv'; link.click(); URL.revokeObjectURL(url)
    toast.success('Analytics report downloaded')
  }
  return <>
    <PageHeading eyebrow="NEXUS / INSIGHTS" title="Analytics" description="Understand your performance and make better decisions." actions={<><RangeSelect range={range} setRange={setRange} /><button className="button button-primary" onClick={exportReport}><Download size={15} /> Export report</button></>} />
    <section className="stats-grid analytics-stats"><StatCard title="Gross revenue" value="$284.6k" change="+12.8%" icon={CreditCard} tone="violet" series={[20, 27, 23, 34, 30, 42, 38, 51]} /><StatCard title="New customers" value="1,284" change="+18.2%" icon={Users} tone="blue" series={[20, 25, 22, 30, 26, 35, 32, 43]} /><StatCard title="Avg. order value" value="$100.33" change="+4.6%" icon={ShoppingBag} tone="green" series={[14, 21, 18, 28, 27, 36, 34, 48]} /><StatCard title="Conversion rate" value="3.68%" change="+2.4%" icon={Activity} tone="orange" series={[18, 22, 20, 27, 25, 32, 30, 38]} /></section>
    <section className="analytics-grid"><article className="card analytics-chart-card"><div className="card-heading"><div><h2>Revenue performance</h2><p>Revenue compared to previous period · {range.toLowerCase()}</p></div><span className="chart-chip"><i className="legend-dot violet-dot" /> 2024</span></div><div className="large-chart"><ResponsiveContainer width="100%" height="100%"><ComposedChart data={salesData} margin={{ top: 16, right: 12, left: -15, bottom: 0 }}><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} dy={9} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} tickFormatter={(v: number) => `$${v}k`} /><Tooltip content={<ChartTooltip prefix="$" suffix="k" />} /><Area dataKey="current" type="monotone" fill="#7857f718" stroke="#7857f7" strokeWidth={2.5} name="Revenue" /><Line dataKey="previous" type="monotone" stroke="#b8b2c8" strokeWidth={2} strokeDasharray="5 4" name="Previous year" dot={false} /></ComposedChart></ResponsiveContainer></div></article>
      <article className="card analytics-channel-card"><div className="card-heading"><div><h2>Acquisition channels</h2><p>Visitor source breakdown</p></div></div><div className="donut-wrap analytics-donut"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={trafficData} dataKey="value" innerRadius={62} outerRadius={84} paddingAngle={4} stroke="none">{trafficData.map((item) => <Cell key={item.name} fill={item.color} />)}</Pie><Tooltip formatter={(value) => [`${value}%`, 'Visitors']} /></PieChart></ResponsiveContainer><div className="donut-center"><strong>24.8k</strong><small>Visitors</small></div></div><div className="traffic-legend">{trafficData.map((item) => <div key={item.name}><span><i style={{ background: item.color }} />{item.name}</span><b>{item.value}%</b></div>)}</div></article>
      <article className="card analytics-chart-card"><div className="card-heading"><div><h2>Sales performance</h2><p>Monthly comparison by year</p></div><span className="chart-chip"><i className="legend-dot blue-dot" /> Orders</span></div><div className="large-chart"><ResponsiveContainer width="100%" height="100%"><BarChart data={salesData} barGap={6} margin={{ top: 15, right: 8, left: -15, bottom: 0 }}><CartesianGrid vertical={false} stroke="var(--line)" strokeDasharray="4 5" /><XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} dy={8} /><YAxis axisLine={false} tickLine={false} tick={{ fill: 'var(--muted)', fontSize: 11 }} /><Tooltip /><Bar dataKey="current" fill="#7958f7" radius={[4, 4, 0, 0]} name="This year" /><Bar dataKey="previous" fill="#e6e2f0" radius={[4, 4, 0, 0]} name="Last year" /></BarChart></ResponsiveContainer></div></article>
      <article className="card insight-card"><div className="insight-icon"><Zap size={18} /></div><span className="eyebrow">KEY INSIGHT</span><h2>Revenue is trending up</h2><p>Your revenue grew <strong>12.8%</strong> compared to the previous period. Organic search is your top-performing acquisition channel this month.</p><div className="insight-stats"><div><small>Top channel</small><strong>Organic · 42%</strong></div><div><small>Best month</small><strong>December</strong></div></div></article>
    </section>
  </>
}

function MessagesPage({ conversations, message, setMessage, onSend }: { conversations: { name: string; text: string; time: string; initials: string }[]; message: string; setMessage: (value: string) => void; onSend: (event: FormEvent) => void }) {
  return <><PageHeading eyebrow="NEXUS / INBOX" title="Messages" description="Keep up with customer conversations in one place." actions={<button className="button button-primary" onClick={() => toast('New conversation is available in this demo inbox')}><Plus size={15} /> New message</button>} /><div className="card messaging-card"><aside className="conversation-list"><div className="conversation-search"><Search size={15} /><input placeholder="Search conversations" /></div>{conversations.map((conversation, index) => <button className={`conversation ${index === 0 ? 'selected' : ''}`} key={conversation.name}><span className="avatar avatar-purple">{conversation.initials}</span><span><strong>{conversation.name}</strong><small>{conversation.text}</small></span><time>{conversation.time}</time></button>)}</aside><section className="chat-panel"><div className="chat-header"><span className="avatar avatar-purple">OR</span><div><strong>Olivia Rhye</strong><small><i className="online-dot" /> Active now · Demo conversation</small></div><button className="icon-button" aria-label="Conversation options" onClick={() => toast('Conversation options')}><Ellipsis size={19} /></button></div><div className="chat-history"><div className="chat-date">Today, May 21</div><div className="chat-bubble received">Hey Alex! Just wanted to check in on the latest order. Is everything on track?<time>10:32 AM</time></div><div className="chat-bubble sent">Hi Olivia! Yes, everything is on track. Your order is being prepared now.<time>10:38 AM · Read</time></div><div className="chat-bubble received">Thanks for the quick update!<time>10:42 AM</time></div></div><form className="chat-compose" onSubmit={onSend}><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message..." aria-label="Write a message" /><button className="button button-primary" type="submit"><ArrowUpRight size={15} /> Send</button></form></section></div></>
}

type Notification = { id: number; title: string; detail: string; read: boolean }
function NotificationsPage({ notifications, setNotifications }: { notifications: Notification[]; setNotifications: (items: Notification[]) => void }) {
  return <><PageHeading eyebrow="NEXUS / UPDATES" title="Notifications" description="All the latest updates from your workspace." actions={<button className="button button-secondary" onClick={() => setNotifications(notifications.map((item) => ({ ...item, read: true })))}><Check size={15} /> Mark all as read</button>} /><section className="card full-notifications"><div className="card-heading"><div><h2>Recent notifications</h2><p>{notifications.filter((item) => !item.read).length} unread notifications</p></div><button className="text-button" onClick={() => { setNotifications([]); toast.success('Notifications cleared') }}>Clear all</button></div>{notifications.length ? notifications.map((item) => <div className={`full-notification ${item.read ? '' : 'unread'}`} key={item.id}><span className="notification-dot"><Bell size={15} /></span><div><strong>{item.title}</strong><p>{item.detail}</p></div><button className="text-button" onClick={() => setNotifications(notifications.filter((n) => n.id !== item.id))}>Dismiss</button></div>) : <EmptyState title="You're all caught up" description="New updates will appear here." />}</section></>
}

function SettingsPage({ dark, setDark }: { dark: boolean; setDark: (value: boolean) => void }) {
  const [name, setName] = useStoredState('nexus-profile-name', 'Alex Rivera')
  const [compact, setCompact] = useStoredState('nexus-compact', false)
  const [emailUpdates, setEmailUpdates] = useStoredState('nexus-email-updates', true)
  const save = (event: FormEvent) => { event.preventDefault(); toast.success('Your preferences are saved') }
  return <><PageHeading eyebrow="NEXUS / PREFERENCES" title="Settings" description="Manage your profile, workspace, and preferences." /><form className={`settings-layout ${compact ? 'compact-settings' : ''}`} onSubmit={save}><div className="settings-nav card"><strong>Settings</strong><a className="selected" href="#profile">Profile</a><a href="#appearance">Appearance</a><a href="#notifications">Notifications</a><a href="#preferences">Preferences</a></div><div className="settings-content"><section className="card settings-section" id="profile"><div className="settings-title"><div><h2>Personal information</h2><p>Update your profile and how you appear to others.</p></div><span className="avatar avatar-purple large-avatar">AR</span></div><label>Display name<input value={name} onChange={(event) => setName(event.target.value)} /></label><label>Email address<input value="alex@nexus.studio" readOnly /></label><label>Role<input value="Workspace administrator" readOnly /></label></section><section className="card settings-section" id="appearance"><div><h2>Appearance</h2><p>Customize how Nexus Admin looks on this device.</p></div><SettingToggle label="Dark mode" detail="Use a dark color scheme throughout the dashboard." checked={dark} onChange={setDark} /><SettingToggle label="Compact layout" detail="Reduce spacing to fit more information on screen." checked={compact} onChange={setCompact} /></section><section className="card settings-section" id="notifications"><div><h2>Notifications</h2><p>Choose which updates you'd like to receive.</p></div><SettingToggle label="Email updates" detail="Receive a weekly summary of your workspace activity." checked={emailUpdates} onChange={setEmailUpdates} /></section><div className="settings-save"><button type="button" className="button button-secondary" onClick={() => { setName('Alex Rivera'); setDark(false); setCompact(false); setEmailUpdates(true); toast('Settings restored to defaults') }}>Reset to default</button><button type="submit" className="button button-primary"><Check size={15} /> Save changes</button></div></div></form></>
}

function SettingToggle({ label, detail, checked, onChange }: { label: string; detail: string; checked: boolean; onChange: (value: boolean) => void }) {
  return <div className="setting-toggle"><span><strong>{label}</strong><small>{detail}</small></span><button type="button" role="switch" aria-checked={checked} className={`switch ${checked ? 'on' : ''}`} onClick={() => onChange(!checked)}><i /></button></div>
}

function HelpPage() {
  return <><PageHeading eyebrow="NEXUS / SUPPORT" title="Help & Support" description="Find your way around Nexus Admin." /><div className="help-grid">{[{ icon: CircleHelp, title: 'Getting started', text: 'Learn the basics of your dashboard and workspace.' }, { icon: FileBarChart, title: 'Reports & analytics', text: 'Understand your performance metrics and exports.' }, { icon: Mail, title: 'Contact support', text: 'Reach our team for help with your account.' }].map(({ icon: Icon, title, text }) => <article className="card help-card" key={title}><span className="stat-icon violet"><Icon size={19} /></span><h2>{title}</h2><p>{text}</p><button className="text-button" onClick={() => toast(`${title} guide is available in this demo`)}>Explore <ArrowRight size={14} /></button></article>)}</div></>
}

function SearchModal({ query, setQuery, results, close, navigate }: { query: string; setQuery: (value: string) => void; results: { title: string; detail: string; to: string; kind: string }[]; close: () => void; navigate: (path: string) => void }) {
  return <motion.div className="modal-backdrop search-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}><motion.div className="search-modal" initial={{ opacity: 0, y: -10, scale: 0.98 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}><div className="global-search-input"><Search size={19} /><input autoFocus placeholder="Search for users, products, orders..." value={query} onChange={(event) => setQuery(event.target.value)} /><kbd>ESC</kbd><button className="icon-button tiny-icon" onClick={close} aria-label="Close search"><X size={17} /></button></div><div className="search-results">{query ? results.length ? <>{results.map((result) => <button key={`${result.kind}-${result.title}`} onClick={() => { navigate(result.to); close() }}><span className="search-result-icon">{result.kind === 'User' ? <Users size={16} /> : result.kind === 'Product' ? <Package size={16} /> : <ShoppingCart size={16} />}</span><span><strong>{result.title}</strong><small>{result.detail}</small></span><span className="result-kind">{result.kind}</span><ArrowUpRight size={15} /></button>)}</> : <div className="search-empty">No results found for “{query}”</div> : <div className="search-hint"><span>Start typing to search across your workspace</span><span><kbd>↑</kbd><kbd>↓</kbd> to navigate</span></div>}</div><div className="search-footer"><span><Command size={12} /> Quick search</span><span>Search users, products & orders</span></div></motion.div></motion.div>
}

function Modal({ title, close, children }: { title: string; close: () => void; children: React.ReactNode }) {
  return <div className="modal-backdrop" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}><div className="modal-card" role="dialog" aria-modal="true" aria-labelledby="modal-title"><div className="modal-heading"><h2 id="modal-title">{title}</h2><button className="icon-button" aria-label="Close modal" onClick={close}><X size={18} /></button></div>{children}</div></div>
}

function App() { return <BrowserRouter><AppFrame /></BrowserRouter> }
export default App
