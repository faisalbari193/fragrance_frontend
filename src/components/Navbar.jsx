import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'
import { Menu, ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'

const links = [
  { to: '/shop', label: 'Shop' },
  { to: '/about', label: 'Our story' },
  { to: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { itemCount } = useCart()
  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="announcement">Complimentary delivery on orders over $150 <span>—</span> Thoughtfully wrapped, always</div>
      <header className="site-header">
        <button className="mobile-menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? 'Close menu' : 'Open menu'} aria-expanded={menuOpen}>
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
        <Link to="/" className="wordmark" onClick={closeMenu} aria-label="Maison Olfactive home">
          <span>MAISON</span><strong>OLFACTIVE</strong>
        </Link>
        <nav className={`main-nav${menuOpen ? ' nav-open' : ''}`} aria-label="Main navigation">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} onClick={closeMenu} className={({ isActive }) => isActive ? 'active' : ''}>{link.label}</NavLink>
          ))}
        </nav>
        <Link to="/cart" className="cart-link" aria-label={`Shopping bag, ${itemCount} items`}>
          <span>Bag</span><ShoppingBag size={18} strokeWidth={1.5} /><span className="cart-count">{itemCount}</span>
        </Link>
      </header>
    </>
  )
}
