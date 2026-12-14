import React, { useCallback, useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../../context/AuthContext'
import { useProducts } from '../../context/ProductsContext'
import { useToast } from '../../context/ToastContext'
import { fetchAllOrders, ORDER_STATUSES, updateOrderStatus } from '../../services/ordersApi'
import {
  createMenuItem,
  deleteMenuItem,
  EDITABLE_CATEGORIES,
  updateMenuItem,
} from '../../services/productsApi'
import './admin.css'

const INITIAL_DISH_FORM = {
  title: '',
  description: '',
  price: '',
  category: 'BURGERS',
  image: '/images/dishes/d1.png',
}

export default function AdminDashboard() {
  const { user, signOut } = useAuth()
  const { products, loading: menuLoading, reload: reloadMenu } = useProducts()
  const { showToast } = useToast()
  const navigate = useNavigate()

  const [activeTab, setActiveTab] = useState('orders')
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [updatingOrderId, setUpdatingOrderId] = useState(null)

  const [dishForm, setDishForm] = useState(INITIAL_DISH_FORM)
  const [creatingDish, setCreatingDish] = useState(false)
  const [priceDrafts, setPriceDrafts] = useState({})
  const [busyMenuId, setBusyMenuId] = useState(null)

  const loadOrders = useCallback(async () => {
    setOrdersLoading(true)
    try {
      const data = await fetchAllOrders()
      setOrders(data)
    } catch (err) {
      showToast(err?.message || 'Failed to load orders.', 'error')
    } finally {
      setOrdersLoading(false)
    }
  }, [showToast])

  useEffect(() => {
    loadOrders()
  }, [loadOrders])

  const stats = useMemo(() => {
    const activeOrders = orders.filter(
      (order) => order.status !== 'Delivered' && order.status !== 'Cancelled'
    ).length
    const revenue = orders
      .filter((order) => order.status !== 'Cancelled')
      .reduce((sum, order) => sum + (Number(order.total_amount) || 0), 0)
    const outOfStock = products.filter((item) => item.in_stock === false).length
    return {
      totalOrders: orders.length,
      activeOrders,
      revenue,
      menuCount: products.length,
      outOfStock,
    }
  }, [orders, products])

  const handleLogout = async () => {
    try {
      await signOut()
      showToast('Signed out successfully.', 'info')
      navigate('/admin/login', { replace: true })
    } catch (err) {
      showToast(err?.message || 'Sign out failed.', 'error')
    }
  }

  const handleStatusChange = async (orderId, nextStatus) => {
    setUpdatingOrderId(orderId)
    try {
      const updated = await updateOrderStatus(orderId, nextStatus)
      setOrders((prev) => prev.map((order) => (order.id === orderId ? updated : order)))
      showToast(`Order ${updated.order_number} updated to "${nextStatus}".`, 'success')
    } catch (err) {
      showToast(err?.message || 'Could not update order status.', 'error')
    } finally {
      setUpdatingOrderId(null)
    }
  }

  const handleCreateDish = async (event) => {
    event.preventDefault()
    if (!dishForm.title.trim() || !dishForm.price || Number(dishForm.price) <= 0) {
      showToast('Please enter a dish title and a valid price greater than 0.', 'error')
      return
    }

    setCreatingDish(true)
    try {
      await createMenuItem(dishForm)
      setDishForm(INITIAL_DISH_FORM)
      reloadMenu()
      showToast(`Added "${dishForm.title.trim()}" to the live menu.`, 'success')
    } catch (err) {
      showToast(err?.message || 'Could not add dish.', 'error')
    } finally {
      setCreatingDish(false)
    }
  }

  const handleSavePrice = async (item) => {
    const draft = priceDrafts[item.id]
    const numericPrice = Number(draft)
    if (!Number.isFinite(numericPrice) || numericPrice <= 0) {
      showToast('Enter a valid price greater than 0.', 'error')
      return
    }

    setBusyMenuId(item.id)
    try {
      await updateMenuItem(item.id, { price: numericPrice })
      reloadMenu()
      setPriceDrafts((prev) => {
        const next = { ...prev }
        delete next[item.id]
        return next
      })
      showToast(`Updated price for "${item.title}" to ${numericPrice.toFixed(2)} EGP.`, 'success')
    } catch (err) {
      showToast(err?.message || 'Could not update price.', 'error')
    } finally {
      setBusyMenuId(null)
    }
  }

  const handleToggleStock = async (item) => {
    const nextInStock = item.in_stock === false
    setBusyMenuId(item.id)
    try {
      await updateMenuItem(item.id, { in_stock: nextInStock })
      reloadMenu()
      showToast(
        `"${item.title}" marked as ${nextInStock ? 'In Stock' : 'Out of Stock'}.`,
        'info'
      )
    } catch (err) {
      showToast(err?.message || 'Could not update stock status.', 'error')
    } finally {
      setBusyMenuId(null)
    }
  }

  const handleDeleteDish = async (item) => {
    if (!window.confirm(`Delete "${item.title}" from the menu?`)) return
    setBusyMenuId(item.id)
    try {
      await deleteMenuItem(item.id)
      reloadMenu()
      showToast(`Deleted "${item.title}" from the menu.`, 'info')
    } catch (err) {
      showToast(err?.message || 'Could not delete dish.', 'error')
    } finally {
      setBusyMenuId(null)
    }
  }

  return (
    <main className="admin-dashboard">
      <div className="admin-container">
        <header className="admin-topbar">
          <div>
            <p className="page-kicker">FoodBaz Kitchen &amp; Operations</p>
            <h1>Admin Dashboard</h1>
            <p className="admin-user-email">Signed in as {user?.email || 'Admin'}</p>
          </div>
          <div className="admin-topbar-actions">
            <button
              type="button"
              className="refresh-btn"
              onClick={() => {
                loadOrders()
                reloadMenu()
              }}
            >
              <i className="fa-solid fa-rotate" aria-hidden="true" /> Refresh Data
            </button>
            <button type="button" className="admin-logout-btn" onClick={handleLogout}>
              <i className="fa-solid fa-right-from-bracket" aria-hidden="true" /> Logout
            </button>
          </div>
        </header>

        <section className="admin-stats-grid" aria-label="Dashboard summary">
          <div className="admin-stat-card">
            <span>Total Orders</span>
            <strong>{stats.totalOrders}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Active Kitchen Orders</span>
            <strong>{stats.activeOrders}</strong>
          </div>
          <div className="admin-stat-card">
            <span>Total Revenue</span>
            <strong>{stats.revenue.toFixed(2)} EGP</strong>
          </div>
          <div className="admin-stat-card">
            <span>Menu Items ({stats.outOfStock} out of stock)</span>
            <strong>{stats.menuCount}</strong>
          </div>
        </section>

        <div className="admin-tabs" role="tablist" aria-label="Admin sections">
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'orders'}
            className={`admin-tab-btn${activeTab === 'orders' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('orders')}
          >
            <i className="fa-solid fa-receipt" aria-hidden="true" /> Live Orders ({orders.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'menu'}
            className={`admin-tab-btn${activeTab === 'menu' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('menu')}
          >
            <i className="fa-solid fa-utensils" aria-hidden="true" /> Menu Management (
            {products.length})
          </button>
        </div>

        {activeTab === 'orders' && (
          <section className="admin-panel" aria-label="Live Orders">
            {ordersLoading ? (
              <div className="admin-skeleton-list">
                <div className="skeleton-line shimmer" />
                <div className="skeleton-line shimmer" />
                <div className="skeleton-line shimmer" />
              </div>
            ) : orders.length === 0 ? (
              <div className="admin-empty">
                <p>No incoming orders yet. Orders placed on the storefront will appear here.</p>
              </div>
            ) : (
              <div className="admin-orders-list">
                {orders.map((order) => {
                  const items = Array.isArray(order.items) ? order.items : []
                  return (
                    <article key={order.id} className="admin-order-card">
                      <div className="admin-order-head">
                        <div>
                          <h3>
                            <Link
                              to={`/orders/${encodeURIComponent(order.order_number)}`}
                              className="back-link"
                            >
                              {order.order_number}
                            </Link>
                          </h3>
                          <span className="admin-order-time">
                            {order.created_at
                              ? new Date(order.created_at).toLocaleString()
                              : 'Just now'}
                          </span>
                        </div>
                        <div className="admin-order-controls">
                          <span
                            className={`status-pill status-${String(order.status)
                              .toLowerCase()
                              .replace(/\s+/g, '-')}`}
                          >
                            {order.status}
                          </span>
                          <select
                            value={order.status}
                            disabled={updatingOrderId === order.id}
                            aria-label={`Update status for order ${order.order_number}`}
                            onChange={(event) => handleStatusChange(order.id, event.target.value)}
                          >
                            {ORDER_STATUSES.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div className="admin-order-body">
                        <div className="admin-order-customer">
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
                        </div>

                        <div className="admin-order-items">
                          <ul>
                            {items.map((item, idx) => (
                              <li key={`${item.id}-${idx}`}>
                                <span>
                                  {item.quantity}&times; {item.name}
                                </span>
                                <strong>
                                  {Number(item.totalPrice ?? item.price * item.quantity).toFixed(2)}{' '}
                                  EGP
                                </strong>
                              </li>
                            ))}
                          </ul>
                          <div className="admin-order-total">
                            <span>Order Total</span>
                            <strong>{Number(order.total_amount).toFixed(2)} EGP</strong>
                          </div>
                        </div>
                      </div>
                    </article>
                  )
                })}
              </div>
            )}
          </section>
        )}

        {activeTab === 'menu' && (
          <section className="admin-panel" aria-label="Menu Management">
            <form className="admin-add-dish-form" onSubmit={handleCreateDish}>
              <h2>Add New Dish</h2>
              <div className="admin-form-grid">
                <input
                  type="text"
                  value={dishForm.title}
                  onChange={(event) =>
                    setDishForm((prev) => ({ ...prev, title: event.target.value }))
                  }
                  placeholder="Dish title (e.g. Truffle Smash Burger) *"
                  aria-label="Dish title"
                  required
                />
                <input
                  type="number"
                  min="1"
                  step="0.5"
                  value={dishForm.price}
                  onChange={(event) =>
                    setDishForm((prev) => ({ ...prev, price: event.target.value }))
                  }
                  placeholder="Price (EGP) *"
                  aria-label="Dish price"
                  required
                />
                <select
                  value={dishForm.category}
                  onChange={(event) =>
                    setDishForm((prev) => ({ ...prev, category: event.target.value }))
                  }
                  aria-label="Dish category"
                >
                  {EDITABLE_CATEGORIES.map((category) => (
                    <option key={category} value={category}>
                      {category}
                    </option>
                  ))}
                </select>
                <input
                  type="text"
                  value={dishForm.image}
                  onChange={(event) =>
                    setDishForm((prev) => ({ ...prev, image: event.target.value }))
                  }
                  placeholder="Image URL or /images/dishes/d1.png"
                  aria-label="Dish image URL"
                />
              </div>
              <textarea
                rows="2"
                value={dishForm.description}
                onChange={(event) =>
                  setDishForm((prev) => ({ ...prev, description: event.target.value }))
                }
                placeholder="Short appetizing description..."
                aria-label="Dish description"
              />
              <button type="submit" className="btn1" disabled={creatingDish}>
                {creatingDish ? 'Adding Dish...' : '+ Add Dish to Menu'}
              </button>
            </form>

            {menuLoading ? (
              <div className="admin-skeleton-list">
                <div className="skeleton-line shimmer" />
                <div className="skeleton-line shimmer" />
              </div>
            ) : (
              <div className="admin-menu-table-wrap">
                <table className="admin-menu-table">
                  <thead>
                    <tr>
                      <th>Dish</th>
                      <th>Category</th>
                      <th>Price (EGP)</th>
                      <th>Availability</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map((item) => {
                      const draftValue =
                        priceDrafts[item.id] !== undefined ? priceDrafts[item.id] : item.price
                      const isBusy = busyMenuId === item.id
                      const inStock = item.in_stock !== false

                      return (
                        <tr key={item.id}>
                          <td>
                            <div className="admin-dish-cell">
                              <img src={item.cover} alt={item.title} />
                              <div>
                                <strong>{item.title}</strong>
                                <p>{item.description}</p>
                              </div>
                            </div>
                          </td>
                          <td>
                            <span className="product-category-badge">{item.category}</span>
                          </td>
                          <td>
                            <div className="admin-price-editor">
                              <input
                                type="number"
                                min="1"
                                step="0.5"
                                value={draftValue}
                                disabled={isBusy}
                                aria-label={`Price for ${item.title}`}
                                onChange={(event) =>
                                  setPriceDrafts((prev) => ({
                                    ...prev,
                                    [item.id]: event.target.value,
                                  }))
                                }
                              />
                              <button
                                type="button"
                                className="admin-small-btn"
                                disabled={isBusy || priceDrafts[item.id] === undefined}
                                onClick={() => handleSavePrice(item)}
                              >
                                Save
                              </button>
                            </div>
                          </td>
                          <td>
                            <button
                              type="button"
                              className={`stock-toggle-btn${inStock ? ' in-stock' : ' out-stock'}`}
                              disabled={isBusy}
                              onClick={() => handleToggleStock(item)}
                            >
                              {inStock ? 'In Stock' : 'Out of Stock'}
                            </button>
                          </td>
                          <td>
                            <button
                              type="button"
                              className="admin-delete-btn"
                              disabled={isBusy}
                              onClick={() => handleDeleteDish(item)}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      )
                    })}
                  </tbody>
                </table>
              </div>
            )}
          </section>
        )}
      </div>
    </main>
  )
}
