import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { cartActions } from '../../../store/cartSlice'
import { selectIsInWishlist, toggleWishlistItem } from '../../../store/wishlistSlice'
import { useToast } from '../../../context/ToastContext'
import StarRating from '../../common/StarRating'

export default function DishesProduct({
  id,
  rate,
  cover,
  subcategory,
  category,
  title,
  price,
  in_stock = true,
}) {
  const dispatch = useDispatch()
  const isWishlisted = useSelector(selectIsInWishlist(id))
  const { showToast } = useToast()
  const [justAdded, setJustAdded] = useState(false)

  const handleAddToCart = () => {
    if (!in_stock) return
    dispatch(cartActions.addToCart({ id, name: title, price, cover }))
    setJustAdded(true)
    showToast(`Added "${title}" to cart`, 'success', 2200)
    setTimeout(() => setJustAdded(false), 1200)
  }

  const handleToggleWishlist = () => {
    dispatch(
      toggleWishlistItem({
        id,
        title,
        price,
        cover,
        category,
        subcategory,
        rate,
      })
    )
    showToast(
      isWishlisted ? `Removed "${title}" from favorites` : `Saved "${title}" to favorites`,
      'info',
      2000
    )
  }

  return (
    <article className={`box product${!in_stock ? ' is-out-of-stock' : ''}`}>
      <div className="product-card-top">
        <div className="product-badges">
          <span className="product-category-badge">{category}</span>
          {!in_stock && <span className="out-of-stock-badge">Out of Stock</span>}
        </div>
        <button
          type="button"
          className={`wishlist-toggle-btn${isWishlisted ? ' is-active' : ''}`}
          onClick={handleToggleWishlist}
          aria-label={isWishlisted ? `Remove ${title} from favorites` : `Save ${title} to favorites`}
          aria-pressed={isWishlisted}
        >
          <i
            className={isWishlisted ? 'fa-solid fa-heart' : 'fa-regular fa-heart'}
            aria-hidden="true"
          />
        </button>
      </div>

      <Link to={`/shop/${id}`} className="product-link">
        <div className="img">
          <img src={cover} alt={title} loading="lazy" />
        </div>
      </Link>

      <div className="title flex">
        <h4>{subcategory}</h4>
        <StarRating rating={rate} />
      </div>

      <div className="boxs">
        <div>
          <Link to={`/shop/${id}`} className="product-link">
            <h3>{title}</h3>
          </Link>
          <span className="dish-price">PRICE {Number(price).toFixed(2)} EGP</span>
        </div>
        <div>
          <button
            type="button"
            className="addbtn"
            onClick={handleAddToCart}
            disabled={!in_stock}
            aria-label={in_stock ? `Add ${title} to cart` : `${title} is out of stock`}
          >
            <i
              className={
                !in_stock
                  ? 'fa-solid fa-ban'
                  : justAdded
                  ? 'fa-solid fa-check'
                  : 'fa-solid fa-plus'
              }
              aria-hidden="true"
            />
          </button>
        </div>
      </div>
    </article>
  )
}
