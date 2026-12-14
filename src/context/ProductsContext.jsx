import React, { createContext, useCallback, useContext, useEffect, useState } from 'react'
import { fetchMenuProducts, MENU_CATEGORIES } from '../services/productsApi'

const ProductsContext = createContext(null)

export function ProductsProvider({ children }) {
  const [products, setProducts] = useState([])
  const [dataSource, setDataSource] = useState('supabase')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [reloadTick, setReloadTick] = useState(0)

  const reload = useCallback(() => {
    setLoading(true)
    setError('')
    setReloadTick((tick) => tick + 1)
  }, [])

  useEffect(() => {
    let active = true

    fetchMenuProducts()
      .then(({ items, source }) => {
        if (!active) return
        setProducts(items)
        setDataSource(source)
        setError('')
      })
      .catch((requestError) => {
        if (!active) return
        setError(requestError.message || 'Unable to load the menu right now.')
      })
      .finally(() => {
        if (active) {
          setLoading(false)
        }
      })

    return () => {
      active = false
    }
  }, [reloadTick])

  return (
    <ProductsContext.Provider
      value={{
        products,
        categories: MENU_CATEGORIES,
        dataSource,
        loading,
        error,
        reload,
      }}
    >
      {children}
    </ProductsContext.Provider>
  )
}

export function useProducts() {
  const context = useContext(ProductsContext)

  if (!context) {
    throw new Error('useProducts must be used inside ProductsProvider')
  }

  return context
}
