import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import { useSearchParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { products, categories } from '../data/products'

export default function Shop() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = searchParams.get('category') || 'All fragrances'
  const [category, setCategory] = useState(initialCategory)
  const [query, setQuery] = useState('')
  const [sort, setSort] = useState('featured')
  const [filtersOpen, setFiltersOpen] = useState(false)

  function chooseCategory(value) {
    setCategory(value)
    const next = new URLSearchParams(searchParams)
    value === 'All fragrances' ? next.delete('category') : next.set('category', value)
    setSearchParams(next, { replace: true })
  }

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesCategory = category === 'All fragrances' || product.category === category
      const searchTerm = query.trim().toLowerCase()
      const matchesSearch = !searchTerm || `${product.name} ${product.brand} ${product.category} ${product.family} ${product.description}`.toLowerCase().includes(searchTerm)
      return matchesCategory && matchesSearch
    })
    if (sort === 'price-low') result = [...result].sort((a, b) => a.price - b.price)
    if (sort === 'price-high') result = [...result].sort((a, b) => b.price - a.price)
    if (sort === 'rating') result = [...result].sort((a, b) => b.rating - a.rating)
    return result
  }, [category, query, sort])

  return (
    <div className="shop-page">
      <div className="shop-heading">
        <p className="eyebrow">The house collection</p>
        <h1>Find your fragrance.</h1>
        <p>Compositions to return to, and new notes to discover.</p>
      </div>
      <div className="shop-controls">
        <div className="shop-result-count">{filteredProducts.length} fragrances</div>
        <div className="shop-tools">
          <label className="search-field">
            <Search size={17} />
            <span className="sr-only">Search fragrances</span>
            <input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search fragrances" />
          </label>
          <button className="filter-toggle" onClick={() => setFiltersOpen(!filtersOpen)} aria-expanded={filtersOpen}><SlidersHorizontal size={15} /> Filter</button>
          <label className="sort-field"><span>Sort by</span>
            <select value={sort} onChange={(event) => setSort(event.target.value)} aria-label="Sort fragrances">
              <option value="featured">Featured</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>
      </div>
      <div className={`shop-content${filtersOpen ? ' filters-open' : ''}`}>
        <aside className="shop-filters" aria-label="Product categories">
          <p>Shop by collection</p>
          <button className={category === 'All fragrances' ? 'selected' : ''} onClick={() => chooseCategory('All fragrances')}>All fragrances <span>{products.length}</span></button>
          {categories.map((item) => (
            <button key={item.name} className={category === item.name ? 'selected' : ''} onClick={() => chooseCategory(item.name)}>{item.name}</button>
          ))}
        </aside>
        <div className="shop-results"><ProductGrid products={filteredProducts} /></div>
      </div>
    </div>
  )
}
