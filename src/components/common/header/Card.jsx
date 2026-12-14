import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import {
  selectCartItems,
  selectCartSubtotal,
  selectCartTotalQuantity,
} from '../../../store/cartSlice'
import { CartItems } from './CartItems'
import { CheckoutForm } from './CheckoutForm'

export const Card = () => {
  const [cartOpen, setCartOpen] = useState(false)

  const totalQuantity = useSelector(selectCartTotalQuantity)
  const cartItems = useSelector(selectCartItems)
  const subtotal = useSelector(selectCartSubtotal)

  const closeCart = () => {
    setCartOpen(false)
  }

  return (
    <>
      <button
        type="button"
        className="cart"
        onClick={() => setCartOpen((open) => !open)}
        aria-label={`Open shopping cart (${totalQuantity} items)`}
      >
        <i className="fa fa-bag-shopping icon" aria-hidden="true" />
        <span>{totalQuantity}</span>
      </button>

      {cartOpen && <div className="overlay" onClick={closeCart} role="presentation" />}

      <aside className={cartOpen ? 'cartItem' : 'cardhide'} aria-label="Shopping cart">
        <div className="flexSB drawer-header">
          <h2>Shopping Cart ({totalQuantity})</h2>
          <button
            type="button"
            onClick={closeCart}
            className="closebtn"
            aria-label="Close shopping cart"
          >
            <i className="fa-solid fa-x" aria-hidden="true" />
          </button>
        </div>

        <div className="drawer-body">
          {cartItems.length === 0 ? (
            <div className="emptyCard">
              <p>Your cart is currently empty.</p>
              <Link to="/shop" className="btn1" onClick={closeCart}>
                Explore Menu
              </Link>
            </div>
          ) : (
            cartItems.map((item) => (
              <CartItems
                key={item.id}
                id={item.id}
                cover={item.cover}
                name={item.name}
                price={item.price}
                quantity={item.quantity}
                totalPrice={item.totalPrice}
              />
            ))
          )}
        </div>

        {cartItems.length > 0 && (
          <div className="checkOut">
            <CheckoutForm total={subtotal} onCloseCart={closeCart} />
          </div>
        )}
      </aside>
    </>
  )
}
