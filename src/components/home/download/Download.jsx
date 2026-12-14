import React from 'react'
import { Link } from 'react-router-dom'
import './download.css'
import Heading from '../../common/Heading'

export default function Download() {
  return (
    <section className="download">
      <div className="scontainer flexSB">
        <div className="left row">
          <div className="img">
            <img src="/images/cta_app.png" alt="FoodBaz mobile ordering preview" />
          </div>
        </div>
        <div className="row">
          <Heading subtitle="Order Anywhere" title="FAST & EASY FOOD DELIVERY" />
          <p style={{ marginBottom: '20px' }}>
            Order directly from our web menu with instant cart sync and 30-minute delivery across
            Downtown Cairo, Zamalek, and Maadi.
          </p>
          <div className="images flex">
            <Link to="/shop" className="btn1">
              Order Online Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
