import React, { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import Header from './header/Header'
import Footer from './footer/Footer'

export default function Layout() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1))
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' })
        return
      }
    }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])

  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  )
}
