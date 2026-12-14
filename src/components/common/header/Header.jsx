import React, { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { navList } from '../../data/Data'
import './header.css'
import { Card } from './Card'
import { WishlistDrawer } from './WishlistDrawer'

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    setMobileMenuOpen(false)
  }, [location.pathname])

  const handleSearch = (event) => {
    event.preventDefault()
    const query = searchTerm.trim()
    navigate(query ? `/shop?search=${encodeURIComponent(query)}` : '/shop')
  }

  return (
    <header className={`header${isScrolled ? ' active' : ''}`}>
      <div className="container paddingTB flexSB">
        <div className="logo">
          <Link to="/" aria-label="FoodBaz Home">
            <img src="/images/logo.png" alt="FoodBaz" />
          </Link>
        </div>

        <nav className="nav utext" aria-label="Main navigation">
          <ul className={mobileMenuOpen ? 'mobile-nav' : 'flexSB'}>
            {navList.map((nav) => (
              <li key={nav.path} className="mlr">
                <Link to={nav.path}>{nav.text}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <form className="search flexSB" onSubmit={handleSearch}>
          <input
            type="search"
            value={searchTerm}
            onChange={(event) => setSearchTerm(event.target.value)}
            placeholder="Search burgers, pizza, drinks..."
            aria-label="Search menu"
          />
          <button type="submit" aria-label="Search">
            <i className="fa fa-search" aria-hidden="true" />
          </button>
        </form>

        <div className="shop flexSB">
          <Card />
          <WishlistDrawer />
        </div>

        <div className="toggle">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <i className="fa fa-times icon" aria-hidden="true" />
            ) : (
              <i className="fa fa-bars icon" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </header>
  )
}
