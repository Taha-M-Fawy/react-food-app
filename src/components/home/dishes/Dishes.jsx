import React, { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import Heading from '../../common/Heading'
import MenuSkeleton from '../../common/MenuSkeleton'
import DishesProduct from './DishesProduct'
import './dishes.css'
import { useProducts } from '../../../context/ProductsContext'

export default function Dishes() {
  const { products, categories, loading, error, reload } = useProducts()
  const [activeCategory, setActiveCategory] = useState('ALL')

  const visibleProducts = useMemo(() => {
    if (activeCategory === 'ALL') {
      const byCategory = categories
        .filter((cat) => cat !== 'ALL')
        .flatMap((cat) => products.filter((item) => item.category === cat).slice(0, 2))
      return byCategory.slice(0, 6)
    }
    return products.filter((item) => item.category === activeCategory).slice(0, 6)
  }, [products, categories, activeCategory])

  return (
    <section className="dishes">
      <div className="scontainer">
        <Heading subtitle="Popular Dishes" title="POPULAR DISHES" />

        <div className="button" role="tablist" aria-label="Menu categories">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              role="tab"
              aria-selected={activeCategory === category}
              onClick={() => setActiveCategory(category)}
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

        {!loading && !error && (
          <div className="content grid2">
            {visibleProducts.map((item) => (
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

        {!loading && !error && (
          <div className="products-more">
            <Link
              to={activeCategory === 'ALL' ? '/shop' : `/shop?category=${activeCategory}`}
              className="btn1"
            >
              View Full Menu
            </Link>
          </div>
        )}
      </div>
    </section>
  )
}
