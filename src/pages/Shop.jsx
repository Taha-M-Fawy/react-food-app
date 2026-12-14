import React, { useMemo } from 'react'
import { useSearchParams } from 'react-router-dom'
import '../components/home/dishes/dishes.css'
import DishesProduct from '../components/home/dishes/DishesProduct'
import MenuSkeleton from '../components/common/MenuSkeleton'
import { useProducts } from '../context/ProductsContext'

export default function Shop() {
  const { products, categories, loading, error, reload } = useProducts()
  const [searchParams, setSearchParams] = useSearchParams()

  const searchTerm = searchParams.get('search') || ''
  const rawCategory = (searchParams.get('category') || 'ALL').toUpperCase()
  const activeCategory = categories.includes(rawCategory) ? rawCategory : 'ALL'

  const handleCategoryChange = (category) => {
    const nextParams = new URLSearchParams(searchParams)
    if (category === 'ALL') {
      nextParams.delete('category')
    } else {
      nextParams.set('category', category)
    }
    setSearchParams(nextParams)
  }

  const handleClearFilters = () => {
    setSearchParams({})
  }

  const filteredProducts = useMemo(() => {
    const normalizedSearch = searchTerm.trim().toLowerCase()

    return products.filter((item) => {
      const matchesCategory = activeCategory === 'ALL' || item.category === activeCategory
      if (!matchesCategory) return false

      if (!normalizedSearch) return true
      return (
        item.title.toLowerCase().includes(normalizedSearch) ||
        item.subcategory.toLowerCase().includes(normalizedSearch) ||
        item.category.toLowerCase().includes(normalizedSearch) ||
        item.country.toLowerCase().includes(normalizedSearch)
      )
    })
  }, [products, activeCategory, searchTerm])

  return (
    <section className="dishes">
      <div className="scontainer">
        <div className="button" role="tablist" aria-label="Filter menu by category">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => handleCategoryChange(category)}
              className={`btn1${activeCategory === category ? ' active-tab' : ''}`}
            >
              {category}
            </button>
          ))}
        </div>

        {loading && <MenuSkeleton count={6} />}

        {error && (
          <div className="products-message">
            <p>{error}</p>
            <button type="button" className="btn1" onClick={reload}>
              Retry
            </button>
          </div>
        )}

        {!loading && !error && searchTerm && (
          <p className="products-message">
            Search results for: <strong>{searchTerm}</strong> ({filteredProducts.length} found)
          </p>
        )}

        {!loading && !error && (
          <div className="content grid2">
            {filteredProducts.map((item) => (
              <DishesProduct
                key={item.id}
                id={item.id}
                category={item.category}
                subcategory={item.subcategory}
                cover={item.cover}
                price={item.price}
                rate={item.rate}
                title={item.title}
                in_stock={item.in_stock}
              />
            ))}
          </div>
        )}

        {!loading && !error && filteredProducts.length === 0 && (
          <div className="products-message">
            <p>No menu items match your current filter.</p>
            <button type="button" className="btn1" onClick={handleClearFilters}>
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  )
}
