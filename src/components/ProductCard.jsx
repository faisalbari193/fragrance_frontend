import { ArrowUpRight, Star } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useCart } from '../context/CartContext'

export default function ProductCard({ product, index = 0 }) {
  const { addToCart } = useCart()

  return (
    <article className="product-card" data-reveal style={{ '--reveal-order': index }}>
      <Link to={`/product/${product.id}`} className="product-image-link" aria-label={`View ${product.name}`}>
        <div className="product-image-wrap">
          <img
            src={product.image}
            alt={product.category === 'Gift Sets' ? `${product.name} fragrance set` : `${product.name} fragrance bottle`}
            loading="lazy"
          />
          {product.originalPrice && <span className="product-badge">A considered offer</span>}
          <span className="image-arrow"><ArrowUpRight size={17} /></span>
        </div>
      </Link>
      <div className="product-info">
        <div className="product-title-line">
          <Link to={`/product/${product.id}`}><h3>{product.name}</h3></Link>
          <p>${product.price}</p>
        </div>
        <div className="product-meta">
          <span>{product.family} · {product.category === 'Gift Sets' ? 'Gift set' : 'Eau de parfum'}</span>
          <span className="rating"><Star size={12} fill="currentColor" /> {product.rating}</span>
        </div>
        <button className="text-button add-card-button" onClick={() => addToCart(product, product.sizes[0])}>
          Add to bag <span aria-hidden="true">+</span>
        </button>
      </div>
    </article>
  )
}
