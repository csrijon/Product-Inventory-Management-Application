import { NavLink, useLocation, useNavigate } from 'react-router-dom'
import {
  Package,
  LayoutDashboard,
  Shapes,
  Warehouse,
  LogOut,
  RefreshCw,
  Bell,
} from 'lucide-react'
import { Shop } from '../context/Shop'
import { useShop } from '../hooks/useShop'
import Brand from '../components/Brand'
import Pages from '../pages/Pages'
import '../css/Sidebar.css'
import '../css/Workspace.css'
const links = [
  ['Dashboard', LayoutDashboard],
  ['Products', Package],
  ['Categories', Shapes],
  ['Inventory', Warehouse],
]
export default function Workspace({ email, logout }) {
  const shop = useShop(),
    navigate = useNavigate(),
    path = useLocation().pathname.split('/')[1]
  const current =
    { Product: 'Products', Details: 'Products', Category: 'Categories' }[
    path
    ] ||
    path ||
    'Dashboard'
  function go(page, id) {
    shop.tell('')
    navigate('/' + page + (id ? '/' + id : ''))
    window.scrollTo(0, 0)
  }
  return (
    <Shop.Provider value={{ ...shop, go, logout, email }}>
      <aside>
        <Brand />
        <nav>
          {links.map(([name, Icon]) => (
            <NavLink
              key={name}
              onClick={() => {
                if (shop.ready) shop.tell('')
              }}
              className={current === name ? 'selected' : ''}
              to={'/' + name}
            >
              <Icon />
              {name}
            </NavLink>
          ))}
        </nav>
        <footer>
          <b>{email[0].toUpperCase()}</b>
          <span title={email}>{email}</span>
          <button aria-label="Sign out" title="Sign out" onClick={logout}>
            <LogOut />
          </button>
        </footer>
      </aside>
      <main>
        <header>
          <span>Home &nbsp; / &nbsp; {current}</span>
          <div className="tools">
            <button
              title="Refresh inventory"
              aria-label="Refresh inventory"
              disabled={shop.busy}
              onClick={shop.refresh}
            >
              <RefreshCw className={shop.busy ? 'spin' : ''} />
            </button>
            <button
              aria-label="View stock alerts"
              title="View stock alerts"
              onClick={() => go('Inventory')}
            >
              <Bell />
              {shop.products?.some((p) => p.quantity <= 5) && <b />}
            </button>
            <strong>{email.slice(0, 2).toUpperCase()}</strong>
          </div>
        </header>
        {shop.message && (
          <div className="notice" role="status">
            {shop.message}
          </div>
        )}
        {shop.ready ? (
          <Pages />
        ) : (
          !shop.busy && (
            <section>
              <h2>Inventory unavailable</h2>
              <p>
                Check that the local API is running on port 4100, then refresh.
              </p>
            </section>
          )
        )}
      </main>
    </Shop.Provider>
  )
}
