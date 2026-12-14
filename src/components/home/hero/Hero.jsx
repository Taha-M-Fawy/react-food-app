import React from 'react'
import { Link } from 'react-router-dom'
import './hero.css'
import { heroHighlights, socialLinks } from '../../data/Data'

export default function Hero() {
  return (
    <section className="hero">
      <div className="container pt">
        <div className="content flexSB">
          <div className="text">
            <h2>Flame-Grilled Signature Burgers</h2>
            <h1>ARE YOU HUNGRY?</h1>
            <p>
              Freshly ground beef patties, stone-oven pizza, and chilled craft drinks delivered hot
              to your door in 30 minutes across Cairo.
            </p>
            <div className="button">
              <Link to="/shop" className="btn1">
                Order Now
              </Link>
              <a href="#menu" className="btn2">
                See Our Menu
              </a>
            </div>
          </div>

          <div className="image">
            <img src="/images/hero.png" alt="FoodBaz signature burger" />
          </div>

          <div className="details">
            {heroHighlights.map((item) => (
              <div className="box flexSB" key={item.id}>
                <div className="id">
                  <h3 className="icon">0{item.id}</h3>
                </div>
                <div className="title">
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="socialIcon flexSB">
          <div className="social flex">
            {socialLinks.slice(0, 3).map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="social-link-item"
              >
                <span className="social-badge">
                  <i className={item.iconClass} aria-hidden="true" />
                </span>
                <span>{item.name}</span>
              </a>
            ))}
          </div>

          <Link to="/shop" className="play flexSB">
            <h5>EXPLORE FULL MENU</h5>
            <i className="fa fa-arrow-right icon" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  )
}
