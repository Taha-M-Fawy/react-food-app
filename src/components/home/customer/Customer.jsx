import React from 'react'
import './customer.css'
import Heading from '../../common/Heading'
import StarRating from '../../common/StarRating'
import { customerReviews, restaurantStats } from '../../data/Data'

export default function Customer() {
  return (
    <section className="customer">
      <div className="scontainer flexSB">
        <div className="left row">
          <Heading subtitle="Customer Feedback" title="WHAT DO OUR CLIENTS SAY?" />
          <p>
            From late-night cravings to weekend family dinners, thousands of Cairo diners trust
            FoodBaz for fresh ingredients, bold flavors, and reliable doorstep delivery.
          </p>

          <div className="leftContent grid2">
            {restaurantStats.slice(0, 2).map((stat) => (
              <div className="box" key={stat.name}>
                <h1>{stat.num}</h1>
                <h4>{stat.name}</h4>
              </div>
            ))}
          </div>
        </div>

        <div className="right row">
          {customerReviews.map((review) => (
            <div className="items" key={review.id}>
              <div className="img flexSB">
                <img src={review.cover} alt={review.name} />
                <span>
                  <i className="fa fa-quote-right" aria-hidden="true" />
                </span>
              </div>
              <p>{review.desc}</p>
              <div className="details">
                <div className="dbox">
                  <h3>{review.name}</h3>
                  <span>{review.role}</span>
                </div>
                <div className="dbox">
                  <StarRating rating={review.rate} />
                  <h4>{review.rateLabel}</h4>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
