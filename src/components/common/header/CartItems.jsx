import React from 'react'
import { useDispatch } from 'react-redux'
import { cartActions } from '../../../store/cartSlice'

export const CartItems = ({ id, cover, name, price, quantity, totalPrice }) => {
  const dispatch = useDispatch()

  const increaseCartItem = () => {
    dispatch(cartActions.addToCart({ id, name, price, cover }))
  }

  const decreaseCartItem = () => {
    dispatch(cartActions.removeFromCart(id))
  }

  return (
    <div className="cardList">
      <div className="cartContent">
        <div className="img">
          <img src={cover} alt={name} />
          <button
            type="button"
            className="remove flexCenter"
            onClick={() => dispatch(cartActions.removeItem(id))}
            aria-label={`Remove ${name}`}
          >
            <i className="fa-solid fa-x" aria-hidden="true" />
          </button>
        </div>

        <div className="details">
          <p>{name}</p>
          <span className="unit-price">Unit Price: {Number(price).toFixed(2)} EGP</span>

          <div className="price flexSB">
            <div className="qty">
              <button
                type="button"
                className="plus"
                onClick={increaseCartItem}
                aria-label={`Increase quantity of ${name}`}
              >
                <i className="fa-solid fa-plus" aria-hidden="true" />
              </button>
              <span className="qty-count" aria-label={`Quantity ${quantity}`}>
                {quantity}
              </span>
              <button
                type="button"
                className="minus"
                onClick={decreaseCartItem}
                aria-label={`Decrease quantity of ${name}`}
              >
                <i className="fa-solid fa-minus" aria-hidden="true" />
              </button>
            </div>
            <div className="priceTitle">{Number(totalPrice).toFixed(2)} EGP</div>
          </div>
        </div>
      </div>
    </div>
  )
}
