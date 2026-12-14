import React, { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useNavigate } from 'react-router-dom'
import { clearCart, selectCartItems } from '../../../store/cartSlice'
import { createOrder } from '../../../services/ordersApi'
import { useToast } from '../../../context/ToastContext'

export const CheckoutForm = ({ total, onCloseCart }) => {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const cartItems = useSelector(selectCartItems)
  const { showToast } = useToast()

  const [showForm, setShowForm] = useState(false)
  const [customerName, setCustomerName] = useState('')
  const [customerPhone, setCustomerPhone] = useState('')
  const [deliveryAddress, setDeliveryAddress] = useState('')
  const [notes, setNotes] = useState('')
  const [error, setError] = useState('')
  const [submitting, setSubmitting] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()

    const trimmedName = customerName.trim()
    const trimmedPhone = customerPhone.trim()
    const trimmedAddress = deliveryAddress.trim()

    if (trimmedName.length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (!/^[+\d][\d\s-]{7,18}$/.test(trimmedPhone)) {
      setError('Please enter a valid phone number (at least 8 digits).')
      return
    }
    if (trimmedAddress.length < 6) {
      setError('Please enter a complete delivery address.')
      return
    }

    setError('')
    setSubmitting(true)

    try {
      const { order, source } = await createOrder({
        customerName: trimmedName,
        customerPhone: trimmedPhone,
        deliveryAddress: trimmedAddress,
        notes,
        items: cartItems,
        totalAmount: total,
      })

      dispatch(clearCart())
      setShowForm(false)
      setCustomerName('')
      setCustomerPhone('')
      setDeliveryAddress('')
      setNotes('')

      showToast(
        source === 'supabase'
          ? `Order ${order.order_number} placed! Tracking live status.`
          : `Order ${order.order_number} saved locally (configure Supabase key to sync).`,
        'success'
      )

      if (onCloseCart) onCloseCart()
      navigate(`/orders/${encodeURIComponent(order.order_number)}`)
    } catch (submitError) {
      const message = submitError?.message || 'Unable to place your order. Please try again.'
      setError(message)
      showToast(message, 'error')
    } finally {
      setSubmitting(false)
    }
  }

  if (!showForm) {
    return (
      <button type="button" disabled={total <= 0} onClick={() => setShowForm(true)}>
        Proceed to Checkout &bull; {total.toFixed(2)} EGP
      </button>
    )
  }

  return (
    <form className="checkout-inline-form" onSubmit={handleSubmit} noValidate>
      <input
        type="text"
        value={customerName}
        onChange={(event) => setCustomerName(event.target.value)}
        placeholder="Full name *"
        aria-label="Full name"
        disabled={submitting}
        required
      />
      <input
        type="tel"
        value={customerPhone}
        onChange={(event) => setCustomerPhone(event.target.value)}
        placeholder="Phone number (e.g. +20 101 234 5678) *"
        aria-label="Phone number"
        disabled={submitting}
        required
      />
      <input
        type="text"
        value={deliveryAddress}
        onChange={(event) => setDeliveryAddress(event.target.value)}
        placeholder="Delivery address in Cairo *"
        aria-label="Delivery address"
        disabled={submitting}
        required
      />
      <textarea
        rows="2"
        value={notes}
        onChange={(event) => setNotes(event.target.value)}
        placeholder="Delivery notes (optional, e.g. no onions, ring bell)"
        aria-label="Optional delivery notes"
        disabled={submitting}
      />

      {error && (
        <p className="checkout-error" role="alert">
          {error}
        </p>
      )}

      <div className="checkout-actions">
        <button type="submit" disabled={submitting}>
          {submitting ? 'Placing Order...' : `Confirm Order (${total.toFixed(2)} EGP)`}
        </button>
        <button
          type="button"
          className="checkout-cancel"
          disabled={submitting}
          onClick={() => {
            setShowForm(false)
            setError('')
          }}
        >
          Cancel
        </button>
      </div>
    </form>
  )
}
