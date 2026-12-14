import ProductCard from './ProductCard'

export default function ProductGrid({ products: list }) {
  if (!list.length) {
    return <div className="empty-results"><p>No fragrances found.</p><span>Try another search or category.</span></div>
  }
  return (
    <div className="product-grid">
      {list.map((product, index) => <ProductCard key={product.id} product={product} index={index} />)}
    </div>
  )
}
