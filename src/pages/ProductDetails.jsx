import { useState } from 'react'
import { ArrowLeft, ArrowUpRight, Check, Star } from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { products } from '../data/products'
import { useCart } from '../context/CartContext'
import QuantitySelector from '../components/QuantitySelector'
import ProductGrid from '../components/ProductGrid'
import SectionHeading from '../components/SectionHeading'

// The key resets image, size and quantity when moving from one product to another.
export default function ProductDetails() {
  const { productId } = useParams()
  return <ProductView key={productId} productId={productId} />
}

function ProductView({ productId }) {
  const product = products.find((item) => item.id === productId)
  const { addToCart } = useCart()
  const [size, setSize] = useState(product?.sizes[1] || product?.sizes[0] || '')
  const [quantity, setQuantity] = useState(1)
  const [added, setAdded] = useState(false)

  if (!product) {
    return <div className="not-found"><p className="eyebrow">A scent has gone missing</p><h1>We can’t find that fragrance.</h1><Link to="/shop" className="button button-dark">Browse the collection</Link></div>
  }

  const related = products.filter((item) => item.id !== product.id && (item.family === product.family || item.category === product.category)).slice(0, 4)

  function handleAdd() {
    addToCart(product, size, quantity)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 2200)
  }

  return (
    <div className="detail-page">
      <Link to="/shop" className="back-link"><ArrowLeft size={15} /> Back to the collection</Link>
      <div className="detail-layout">
        <div className="detail-gallery">
          <div className="detail-main-image"><img src={product.image} alt={`${product.name} perfume`} /></div>
        </div>
        <div className="detail-info">
          <p className="eyebrow">{product.brand} · {product.family}</p>
          <h1>{product.name}</h1>
          <div className="detail-rating"><span><Star size={14} fill="currentColor" /> {product.rating}</span><span className="detail-review-count">{product.reviewCount} reviews</span></div>
          <p className="detail-price">${product.price}{product.originalPrice && <del>${product.originalPrice}</del>}</p>
          <p className="detail-description">{product.description}</p>
          <div className="size-selector">
            <div><span>Size</span><span>{size}</span></div>
            <div className="size-options">
              {product.sizes.map((option) => <button key={option} onClick={() => setSize(option)} className={size === option ? 'size-selected' : ''}>{option}</button>)}
            </div>
          </div>
          <div className="purchase-row">
            <QuantitySelector value={quantity} onChange={setQuantity} />
            <button className="button button-dark detail-add" onClick={handleAdd}>{added ? <><Check size={16} /> Added to your bag</> : <>Add to bag — ${product.price * quantity}</>}</button>
          </div>
          <div className="delivery-note"><span>Complimentary delivery</span> on orders over $150</div>
          <div className="notes-list">
            {[['Top notes', product.topNotes], ['Heart notes', product.middleNotes], ['Base notes', product.baseNotes]].map(([label, notes]) => (
              <div className="notes-row" key={label}><h3>{label}</h3><p>{notes.join(' · ')}</p></div>
            ))}
          </div>
          <p className="detail-smallprint">Made in Grasse, France <span>·</span> Vegan <span>·</span> Thoughtfully packaged</p>
        </div>
      </div>
      {related.length > 0 && <section className="related-section"><div className="section-topline"><SectionHeading eyebrow="Continue exploring" title="You may also love" /><Link to="/shop" className="underlined-link">See all <ArrowUpRight size={15} /></Link></div><ProductGrid products={related} /></section>}
    </div>
  )
}
