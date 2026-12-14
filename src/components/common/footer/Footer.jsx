import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import './footer.css'
import { blogPosts, navList, socialLinks } from '../../data/Data'

export default function Footer() {
  const [email, setEmail] = useState('')
  const [newsletterMessage, setNewsletterMessage] = useState('')

  const handleSubscribe = (event) => {
    event.preventDefault()
    const trimmed = email.trim()
    if (!trimmed || !trimmed.includes('@')) {
      setNewsletterMessage('Please enter a valid email address.')
      return
    }
    setNewsletterMessage(`Subscribed ${trimmed}! Watch your inbox for weekly deals.`)
    setEmail('')
  }

  return (
    <>
      <footer>
        <div className="scontainer">
          <div className="newLetter flexSB">
            <h1 className="row">SUBSCRIBE NEWSLETTER</h1>
            <form className="input flex row" onSubmit={handleSubscribe}>
              <input
                type="email"
                value={email}
                onChange={(event) => setEmail(event.target.value)}
                placeholder="Enter your email"
                aria-label="Newsletter email"
              />
              <button type="submit" className="btn1">
                SUBSCRIBE NOW
              </button>
            </form>
          </div>
          {newsletterMessage && (
            <p className="newsletter-status" role="status">
              {newsletterMessage}
            </p>
          )}

          <div className="content grid">
            <div className="items">
              <h3>ABOUT FOODBAZ</h3>
              <p>
                Flame-grilled smash burgers, wood-fired pizza, and handcrafted drinks delivered hot
                across Cairo.
              </p>
            </div>

            <div className="items">
              <h3>CONTACT US</h3>
              <h4>
                <span>ADDRESS : </span>12 Tahrir Square, Downtown Cairo
              </h4>
              <h4>
                <span>MAIL : </span>support@foodbaz.eg
              </h4>
              <h4>
                <span>PHONE : </span>+20 101 234 5678
              </h4>
              <h4>
                <span>HOURS : </span>10:00 AM - 2:00 AM
              </h4>
            </div>

            <div className="items">
              <h3>LINKS</h3>
              <ul>
                {navList.map((val) => (
                  <li key={val.path}>
                    <Link to={val.path}>{val.text}</Link>
                  </li>
                ))}
                <li>
                  <Link to="/admin">admin dashboard</Link>
                </li>
              </ul>
            </div>

            <div className="items blogs">
              <h3>RECENT BLOG</h3>
              {blogPosts.slice(0, 2).map((post) => (
                <Link to="/blog" className="box flex" key={post.id}>
                  <div className="img">
                    <img src={post.cover} alt={post.name} />
                  </div>
                  <div className="text">
                    <h5>{post.name}</h5>
                    <span>{post.date}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </footer>

      <section className="legal">
        <div className="scontainer flexSB">
          <div className="logo">
            <Link to="/">
              <img src="/images/logo.png" alt="FoodBaz" />
            </Link>
          </div>
          <p>&copy; {new Date().getFullYear()} FoodBaz Egypt. All rights reserved.</p>
          <div className="social">
            {socialLinks.map((item) => (
              <a
                key={item.name}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                aria-label={item.name}
              >
                <i className={item.iconClass} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
