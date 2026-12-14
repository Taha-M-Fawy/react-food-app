import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import './offer.css'
import Heading from '../../common/Heading'
import { specialOffers } from '../../data/Data'
import { addToCart } from '../../../store/cartSlice'

export default function Offer() {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const offer = specialOffers.featuredMeal

  const handleOrderOffer = () => {
    dispatch(addToCart(offer))
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <section className="offer">
      <div className="scontainer flexSB">
        <div className="row">
          <Heading subtitle="Special Offer" title="GOOD FOOD, DRINKS & GREAT COMPANY." />
          <p>
            Treat yourself to our Smokehouse Double Burger paired with crispy seasoned fries and a
            chilled craft cooler — freshly made to order and ready for fast delivery or dine-in.
          </p>

          <div className="button flex">
            <button type="button" className="btn2" onClick={handleOrderOffer}>
              {added ? 'Added to Cart!' : 'Order Now'}
            </button>
            <h1>
              {offer.price.toFixed(2)} EGP <span>{offer.originalPrice.toFixed(2)} EGP</span>
            </h1>
          </div>
        </div>
        <div className="row">
          <img src="/images/offer_img.png" alt={offer.name} />
        </div>
      </div>
    </section>
  )
}
