import { Instagram, ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <Link to="/" className="wordmark wordmark-footer"><span>MAISON</span><strong>OLFACTIVE</strong></Link>
          <p>Fragrance, composed slowly.<br />Made to be remembered.</p>
        </div>
        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/shop">All fragrances</Link>
          <Link to="/shop?category=Oud%20Collection">Oud collection</Link>
          <Link to="/shop?category=Gift%20Sets">Gifts & discovery</Link>
        </div>
        <div className="footer-column">
          <h3>Maison</h3>
          <Link to="/about">Our story</Link>
          <Link to="/contact">Contact us</Link>
          <a href="mailto:bonjour@maisonolfactive.com">Shipping & returns</a>
        </div>
        <div className="footer-social">
          <h3>Stay close</h3>
          <a href="https://www.instagram.com/" target="_blank" rel="noreferrer">Instagram <Instagram size={15} /></a>
          <Link to="/contact">Write us <ArrowUpRight size={15} /></Link>
        </div>
      </div>
      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} Maison Olfactive</span>
        <span>Composed with care in Grasse, France</span>
        <span>Demo project by Faisal. Not a real store.</span>
      </div>
    </footer>
  )
}
