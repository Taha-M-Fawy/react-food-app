import React from 'react'
import { Link } from 'react-router-dom'
import './menu.css'
import Heading from '../../common/Heading'
import { menuCategoriesPreview } from '../../data/Data'

export default function Menu() {
  return (
    <section id="menu" className="menu">
      <div className="scontainer">
        <Heading subtitle="Our Popular Menu" title="WHAT WOULD YOU LIKE?" />

        <div className="content grid">
          {menuCategoriesPreview.map((item) => (
            <Link
              to={`/shop?category=${encodeURIComponent(item.category)}`}
              className="box"
              key={item.id}
            >
              <div className="id flexSB">
                <span>
                  <i className={item.iconClass} aria-hidden="true" />
                </span>
                <h1>0{item.id}</h1>
              </div>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
              <img src={item.cover} alt={item.title} />
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
