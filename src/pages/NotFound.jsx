import React from 'react'
import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <main className="simple-page not-found">
      <p className="page-kicker">Error 404</p>
      <h1>Page not found</h1>
      <p>
        The page you are looking for does not exist or may have moved. Head back to our menu to
        explore fresh burgers, stone-oven pizza, drinks, and desserts.
      </p>
      <div className="page-actions">
        <Link to="/" className="btn1">
          Back to Home
        </Link>
        <Link to="/shop" className="back-link">
          Browse Menu &rarr;
        </Link>
      </div>
    </main>
  )
}
