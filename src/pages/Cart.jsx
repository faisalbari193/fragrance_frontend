import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import QuantitySelector from '../components/QuantitySelector'

const money = (amount) => `$${amount.toFixed(2)}`

export default function Cart() {
  const { items, subtotal, updateQuantity, removeFromCart, clearCart } = useCart()
  const [orderPlaced, setOrderPlaced] = useState(false)

  function handleCheckout() {
    clearCart()
    setOrderPlaced(true)
  }

  if (orderPlaced) {
    return <div className="cart-empty order-success"><span className="success-icon"><Check size={22} /></span><p className="eyebrow">A good choice</p><h1>Your order is reserved.</h1><p>This is a demo storefront, so no payment was taken. Thank you for discovering Maison Olfactive.</p><Link to="/shop" className="button button-dark">Continue exploring</Link></div>
  }

  if (items.length === 0) {
    return <div className="cart-empty"><p className="eyebrow">The beginning of a good thing</p><h1>Your bag is taking a moment.</h1><p>It’s ready when you are. Find a fragrance to make the day your own.</p><Link to="/shop" className="button button-dark">Explore fragrances <ArrowUpRight size={16} /></Link></div>
  }

  const shipping = subtotal >= 150 ? 0 : 12

  return (
    <div className="cart-page">
      <Link to="/shop" className="back-link"><ArrowLeft size={15} /> Continue shopping</Link>
      <div className="cart-heading"><div><p className="eyebrow">Almost yours</p><h1>Your bag</h1></div><span>{items.reduce((count, item) => count + item.quantity, 0)} pieces</span></div>
      <div className="cart-layout">
        <div className="cart-items">
          {items.map(({ key, product, size, quantity }) => (
            <article className="cart-item" key={key}>
              <Link to={`/product/${product.id}`} className="cart-item-image"><img src={product.image} alt={`${product.name} fragrance`} /></Link>
              <div className="cart-item-details">
                <div className="cart-item-heading"><div><Link to={`/product/${product.id}`}><h2>{product.name}</h2></Link><p>{size} · {product.family}</p></div><button className="remove-item" onClick={() => removeFromCart(key)} aria-label={`Remove ${product.name} from bag`}><X size={17} /></button></div>
                <div className="cart-item-bottom"><QuantitySelector value={quantity} onChange={(value) => updateQuantity(key, value)} label={`Quantity for ${product.name}`} /><strong>{money(product.price * quantity)}</strong></div>
              </div>
            </article>
          ))}
        </div>
        <aside className="order-summary">
          <h2>Order summary</h2>
          <div className="summary-row"><span>Subtotal</span><span>{money(subtotal)}</span></div>
          <div className="summary-row"><span>Delivery</span><span>{shipping === 0 ? 'Complimentary' : money(shipping)}</span></div>
          {shipping > 0 && <p className="shipping-hint">Add {money(150 - subtotal)} for complimentary delivery.</p>}
          <div className="summary-total"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div>
          <button className="button button-dark checkout-button" onClick={handleCheckout}>Continue to checkout <ArrowUpRight size={16} /></button>
          <p className="checkout-note">Secure checkout · Thoughtfully wrapped</p>
          <Link to="/shop" className="summary-back">Discover more fragrances</Link>
        </aside>
      </div>
    </div>
  )
}
