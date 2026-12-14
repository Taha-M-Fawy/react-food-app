import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link, useParams } from 'react-router-dom'
import '../components/home/dishes/dishes.css'
import { cartActions } from '../store/cartSlice'
import { selectIsInWishlist, toggleWishlistItem } from '../store/wishlistSlice'
import { useProducts } from '../context/ProductsContext'
import { useToast } from '../context/ToastContext'
import StarRating from '../components/common/StarRating'

export default function ProductDetails() {
  const { id } = useParams()
  const { products, loading, error } = useProducts()
  const { showToast } = useToast()
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)

  const product = products.find((item) => String(item.id) === String(id))
  const isWishlisted = useSelector(selectIsInWishlist(product?.id))

  if (loading) {
    return (
      <main className="product-details">
        <div className="product-details-content">
          <div className="skeleton-image shimmer" style={{ height: '380px' }} />
          <div>
            <div className="skeleton-line short shimmer" />
            <div className="skeleton-line shimmer" />
            <div className="skeleton-line shimmer" />
          </div>
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="product-details">
        <p>{error}</p>
      </main>
    )
  }

  if (!product) {
    return (
      <main className="product-details not-found">
        <h2>Dish not found</h2>
        <p>This menu item could not be found. It may have been removed or renamed.</p>
        <Link to="/shop" className="back-link">
          &larr; Back to shop
        </Link>
      </main>
    )
  }

  const inStock = product.in_stock !== false

  const handleAddToCart = () => {
    if (!inStock) return
    dispatch(
      cartActions.addToCart({
        id: product.id,
        name: product.title,
        price: product.price,
        cover: product.cover,
      })
    )
    setAdded(true)
    showToast(`Added "${product.title}" to cart`, 'success', 2200)
    setTimeout(() => setAdded(false), 1500)
  }

  const handleToggleWishlist = () => {
    dispatch(
      toggleWishlistItem({
        id: product.id,
        title: product.title,
        price: product.price,
        cover: product.cover,
        category: product.category,
        subcategory: product.subcategory,
        rate: product.rate,
      })
    )
    showToast(
      isWishlisted ? `Removed "${product.title}" from favorites` : `Saved "${product.title}" to favorites`,
      'info',
      2000
    )
  }

  return (
    <main className="product-details">
      <Link to="/shop" className="back-link">
        &larr; Back to shop
      </Link>
      <div className="product-details-content">
        <div className="product-details-image">
          <img src={product.cover} alt={product.title} />
        </div>
        <div className="product-details-info">
          <div className="product-badges">
            <span className="product-category">
              {product.category} &bull; {product.subcategory} / {product.country}
            </span>
            {!inStock && <span className="out-of-stock-badge">Out of Stock</span>}
          </div>
          <h1>{product.title}</h1>
          <div className="product-rating">
            <StarRating rating={product.rate} />
          </div>
          <p className="product-description">{product.description}</p>
          <strong className="product-price">{Number(product.price).toFixed(2)} EGP</strong>
          <div className="details-actions">
            <button
              className="addbtn details-add-button"
              type="button"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              {!inStock ? 'Currently Out of Stock' : added ? 'Added to Cart!' : 'Add to Cart'}
            </button>
            <button
              type="button"
              className={`details-wishlist-button${isWishlisted ? ' is-active' : ''}`}
              onClick={handleToggleWishlist}
              aria-pressed={isWishlisted}
            >
              <i
                className={isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}
                aria-hidden="true"
              />{' '}
              {isWishlisted ? 'Saved' : 'Save to Favorites'}
            </button>
          </div>
        </div>
      </div>
    </main>
  )
}
