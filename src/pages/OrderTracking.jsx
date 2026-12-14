import React, { useCallback, useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { fetchOrderByNumber } from '../services/ordersApi'

const TRACKING_STEPS = ['Pending', 'Preparing', 'Out for Delivery', 'Delivered']

export default function OrderTracking() {
  const { orderNumber } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [refreshing, setRefreshing] = useState(false)
  const [error, setError] = useState('')

  const loadOrder = useCallback(
    async (isRefresh = false) => {
      if (isRefresh) setRefreshing(true)
      else setLoading(true)

      try {
        const result = await fetchOrderByNumber(orderNumber)
        setOrder(result)
        setError('')
      } catch (err) {
        setError(err?.message || 'Unable to fetch order status right now.')
      } finally {
        setLoading(false)
        setRefreshing(false)
      }
    },
    [orderNumber]
  )

  useEffect(() => {
    loadOrder(false)
  }, [loadOrder])

  useEffect(() => {
    if (!order || order.status === 'Delivered' || order.status === 'Cancelled') {
      return undefined
    }
    const interval = setInterval(() => {
      loadOrder(true)
    }, 15000)
    return () => clearInterval(interval)
  }, [order, loadOrder])

  if (loading) {
    return (
      <main className="order-tracking-page">
        <div className="tracking-card">
          <div className="skeleton-line short shimmer" />
          <div className="skeleton-line shimmer" />
          <div className="skeleton-line shimmer" />
        </div>
      </main>
    )
  }

  if (error) {
    return (
      <main className="order-tracking-page">
        <div className="tracking-card">
          <p className="page-kicker">Order Tracking</p>
          <h1>Could not load order</h1>
          <p>{error}</p>
          <div className="page-actions">
            <button type="button" className="btn1" onClick={() => loadOrder(false)}>
              Retry
            </button>
            <Link to="/shop" className="back-link">
              Back to Menu
            </Link>
          </div>
        </div>
      </main>
    )
  }

  if (!order) {
    return (
      <main className="order-tracking-page">
        <div className="tracking-card">
          <p className="page-kicker">Order Not Found</p>
          <h1>We couldn&apos;t find order {orderNumber}</h1>
          <p>Double-check your order number or place a new order from our menu.</p>
          <div className="page-actions">
            <Link to="/shop" className="btn1">
              Browse Menu
            </Link>
          </div>
        </div>
      </main>
    )
  }

  const isCancelled = order.status === 'Cancelled'
  const activeStepIndex = TRACKING_STEPS.indexOf(order.status)
  const items = Array.isArray(order.items) ? order.items : []

  return (
    <main className="order-tracking-page">
      <div className="tracking-card">
        <div className="tracking-header">
          <div>
            <p className="page-kicker">Live Order Tracking</p>
            <h1>Order {order.order_number}</h1>
            <p className="tracking-meta">
              Placed on{' '}
              {order.created_at
                ? new Date(order.created_at).toLocaleString()
                : 'Just now'}
            </p>
          </div>
          <div className="tracking-header-actions">
            <span className={`status-pill status-${order.status.toLowerCase().replace(/\s+/g, '-')}`}>
              {order.status}
            </span>
            <button
              type="button"
              className="refresh-btn"
              onClick={() => loadOrder(true)}
              disabled={refreshing}
            >
              <i className="fa-solid fa-rotate" aria-hidden="true" />{' '}
              {refreshing ? 'Refreshing...' : 'Refresh Status'}
            </button>
          </div>
        </div>

        {isCancelled ? (
          <div className="tracking-cancelled-banner" role="status">
            <i className="fa-solid fa-ban" aria-hidden="true" /> This order has been cancelled.
            Contact support at +20 101 234 5678 if you need help.
          </div>
        ) : (
          <ol className="tracking-stepper" aria-label="Order progress">
            {TRACKING_STEPS.map((step, index) => {
              const completed = activeStepIndex >= index
              const current = activeStepIndex === index
              return (
                <li
                  key={step}
                  className={`tracking-step${completed ? ' is-completed' : ''}${
                    current ? ' is-current' : ''
                  }`}
                >
                  <span className="step-dot">{completed ? '✓' : index + 1}</span>
                  <span className="step-label">{step}</span>
                </li>
              )
            })}
          </ol>
        )}

        <div className="tracking-grid">
          <section className="tracking-section">
            <h2>Delivery Details</h2>
            <p>
              <strong>Customer:</strong> {order.customer_name}
            </p>
            <p>
              <strong>Phone:</strong> {order.customer_phone}
            </p>
            <p>
              <strong>Address:</strong> {order.delivery_address}
            </p>
            {order.notes && (
              <p>
                <strong>Notes:</strong> {order.notes}
              </p>
            )}
          </section>

          <section className="tracking-section">
            <h2>Order Summary</h2>
            <ul className="tracking-items">
              {items.map((item, idx) => (
                <li key={`${item.id}-${idx}`} className="tracking-item-row">
                  <span>
                    {item.quantity}&times; {item.name}
                  </span>
                  <strong>
                    {Number(item.totalPrice ?? item.price * item.quantity).toFixed(2)} EGP
                  </strong>
                </li>
              ))}
            </ul>
            <div className="tracking-total">
              <span>Total</span>
              <strong>{Number(order.total_amount).toFixed(2)} EGP</strong>
            </div>
          </section>
        </div>

        <div className="page-actions">
          <Link to="/shop" className="btn1">
            Order More Food
          </Link>
          <Link to="/" className="back-link">
            Back to Home
          </Link>
        </div>
      </div>
    </main>
  )
}
