import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import Heading from '../../common/Heading'
import './discount.css'
import { specialOffers } from '../../data/Data'
import { addToCart } from '../../../store/cartSlice'

export default function Discount() {
  const dispatch = useDispatch()
  const [added, setAdded] = useState(false)
  const offer = specialOffers.komboPack

  const handleOrderCombo = () => {
    dispatch(addToCart(offer))
    setAdded(true)
    setTimeout(() => setAdded(false), 1600)
  }

  return (
    <section className="discount offer">
      <div className="scontainer flexSB">
        <div className="row">
          <Heading subtitle="Special Combo Pack" title="THE BEST SMASH BURGERS IN TOWN" />
          <p>
            Hosting friends or craving a feast? Our Family Feast Pack bundles two double smash
            burgers, a stone-oven Margherita pizza, and two chilled coolers at a special combo
            price.
          </p>
          <div className="button flex">
            <button type="button" className="btn2" onClick={handleOrderCombo}>
              {added ? 'Added to Cart!' : 'Order Now'}
            </button>
            <h1>
              {offer.price.toFixed(2)} EGP <span>{offer.originalPrice.toFixed(2)} EGP</span>
            </h1>
          </div>
        </div>
      </div>
    </section>
  )
}
