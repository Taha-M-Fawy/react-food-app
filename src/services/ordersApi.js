import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

export const ORDER_STATUSES = [
  'Pending',
  'Preparing',
  'Out for Delivery',
  'Delivered',
  'Cancelled',
]

const LOCAL_ORDERS_KEY = 'foodbaz_local_orders_v1'

export function generateOrderNumber() {
  const randomDigits = Math.floor(1000 + Math.random() * 9000)
  return `FB-${randomDigits}`
}

function readLocalOrders() {
  try {
    const raw = window.localStorage.getItem(LOCAL_ORDERS_KEY)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function writeLocalOrders(orders) {
  try {
    window.localStorage.setItem(LOCAL_ORDERS_KEY, JSON.stringify(orders))
  } catch {
    // Ignore storage errors
  }
}

export async function createOrder({
  customerName,
  customerPhone,
  deliveryAddress,
  notes = '',
  items,
  totalAmount,
}) {
  const orderRecord = {
    order_number: generateOrderNumber(),
    customer_name: customerName.trim(),
    customer_phone: customerPhone.trim(),
    delivery_address: deliveryAddress.trim(),
    notes: notes.trim(),
    items: items.map((item) => ({
      id: item.id,
      name: item.name,
      price: Number(item.price),
      quantity: Number(item.quantity),
      totalPrice: Number(item.totalPrice),
      cover: item.cover || '',
    })),
    total_amount: Number(Number(totalAmount).toFixed(2)),
    status: 'Pending',
  }

  if (!isSupabaseConfigured || !supabase) {
    const localOrder = {
      ...orderRecord,
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString(),
    }
    const existing = readLocalOrders()
    writeLocalOrders([localOrder, ...existing])
    return { order: localOrder, source: 'local' }
  }

  const { data, error } = await supabase
    .from('orders')
    .insert([orderRecord])
    .select()
    .single()

  if (error) throw error
  return { order: data, source: 'supabase' }
}

export async function fetchOrderByNumber(orderNumber) {
  const normalized = String(orderNumber || '').trim().toUpperCase()
  if (!normalized) return null

  if (!isSupabaseConfigured || !supabase) {
    return readLocalOrders().find(
      (order) => String(order.order_number).toUpperCase() === normalized
    ) || null
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .eq('order_number', normalized)
    .maybeSingle()

  if (error) throw error
  return data
}

export async function fetchAllOrders() {
  if (!isSupabaseConfigured || !supabase) {
    return readLocalOrders()
  }

  const { data, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false })

  if (error) throw error
  return Array.isArray(data) ? data : []
}

export async function updateOrderStatus(orderId, status) {
  if (!ORDER_STATUSES.includes(status)) {
    throw new Error(`Invalid status: ${status}`)
  }

  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_ANON_KEY to .env.')
  }

  const { data, error } = await supabase
    .from('orders')
    .update({ status })
    .eq('id', orderId)
    .select()
    .single()

  if (error) throw error
  return data
}
