import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { addToCart } from '../../../store/cartSlice'
import {
  removeWishlistItem,
  selectWishlistCount,
  selectWishlistItems,
} from '../../../store/wishlistSlice'

export const WishlistDrawer = () => {
  const [open, setOpen] = useState(false)
  const dispatch = useDispatch()
  const items = useSelector(selectWishlistItems)
  const count = useSelector(selectWishlistCount)

  const closeDrawer = () => setOpen(false)

  const handleMoveToCart = (item) => {
    dispatch(
      addToCart({
        id: item.id,
        name: item.title,
        price: item.price,
        cover: item.cover,
      })
    )
  }

  return (
    <>
      <button
        type="button"
        className="cart"
        onClick={() => setOpen((prev) => !prev)}
        aria-label={`Open saved favorites (${count} items)`}
      >
        <i className="fa fa-heart icon" aria-hidden="true" />
        <span>{count}</span>
      </button>

      {open && (
        <div
          className="overlay"
          onClick={closeDrawer}
          role="presentation"
        />
      )}

      <aside className={open ? 'cartItem' : 'cardhide'} aria-label="Saved favorites">
        <div className="flexSB drawer-header">
          <h2>Favorites ({count})</h2>
          <button
            type="button"
            onClick={closeDrawer}
            className="closebtn"
            aria-label="Close favorites"
          >
            <i className="fa-solid fa-x" aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {items.length === 0 ? (
            <div className="emptyCard">
              <p>No favorite dishes saved yet.</p>
              <Link to="/shop" className="btn1" onClick={closeDrawer}>
                Browse Menu
              </Link>
            </div>
          ) : (
            items.map((item) => (
              <div className="cardList" key={item.id}>
                <div className="cartContent">
                  <div className="img">
                    <img src={item.cover} alt={item.title} />
                    <button
                      type="button"
                      className="remove flexCenter"
                      onClick={() => dispatch(removeWishlistItem(item.id))}
                      aria-label={`Remove ${item.title} from favorites`}
                    >
                      <i className="fa-solid fa-x" aria-hidden="true" />
                    </button>
                  </div>
                  <div className="details">
                    <Link to={`/shop/${item.id}`} onClick={closeDrawer}>
                      <p>{item.title}</p>
                    </Link>
                    <span className="unit-price">{Number(item.price).toFixed(2)} EGP</span>
                    <div className="wishlist-item-actions">
                      <button
                        type="button"
                        className="wishlist-add-btn"
                        onClick={() => handleMoveToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </aside>
    </>
  )
}
