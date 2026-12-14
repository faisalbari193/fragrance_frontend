import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function CategoryCard({ category }) {
  return (
    <Link className="category-card" to={`/shop?category=${encodeURIComponent(category.name)}`}>
      <img src={category.image} alt="" loading="lazy" />
      <span className="category-overlay" />
      <span className="category-copy">
        <small>{category.detail}</small>
        <strong>{category.title}</strong>
      </span>
      <span className="category-arrow"><ArrowUpRight size={18} /></span>
    </Link>
  )
}
