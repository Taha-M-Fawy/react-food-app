import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

export const MENU_CATEGORIES = ['ALL', 'BURGERS', 'PIZZA', 'DRINKS', 'DESSERTS']
export const EDITABLE_CATEGORIES = ['BURGERS', 'PIZZA', 'DRINKS', 'DESSERTS']

export const FALLBACK_PRODUCTS = [
  {
    id: 'fallback-burger-1',
    cover: '/images/dishes/d1.png',
    title: 'Double Smash Cheeseburger',
    category: 'BURGERS',
    subcategory: 'FoodBaz Grill',
    price: 165,
    rate: 5,
    country: 'Cairo, EG',
    in_stock: true,
    description:
      'Two seared beef patties layered with aged cheddar, caramelized onions, and smoky house sauce on toasted brioche.',
  },
  {
    id: 'fallback-burger-2',
    cover: '/images/dishes/d5.png',
    title: 'Truffle Mushroom Swiss Burger',
    category: 'BURGERS',
    subcategory: 'FoodBaz Grill',
    price: 195,
    rate: 5,
    country: 'Cairo, EG',
    in_stock: true,
    description:
      'Flame-grilled prime beef topped with sauteed cremini mushrooms, melted Swiss cheese, and roasted garlic aioli.',
  },
  {
    id: 'fallback-pizza-1',
    cover: '/images/dishes/d2.png',
    title: 'Wood-Fired Margherita Pizza',
    category: 'PIZZA',
    subcategory: 'Stone Oven',
    price: 190,
    rate: 5,
    country: 'Cairo, EG',
    in_stock: true,
    description:
      '48-hour fermented sourdough crust topped with San Marzano tomato sauce, fresh buffalo mozzarella, and sweet basil.',
  },
  {
    id: 'fallback-pizza-2',
    cover: '/images/dishes/d6.png',
    title: 'Spicy Beef Pepperoni Pizza',
    category: 'PIZZA',
    subcategory: 'Stone Oven',
    price: 225,
    rate: 4,
    country: 'Cairo, EG',
    in_stock: true,
    description:
      'Crisp stone-baked crust loaded with crispy beef pepperoni, mozzarella, pickled jalapenos, and hot honey drizzle.',
  },
  {
    id: 'fallback-drink-1',
    cover: '/images/dishes/d3.png',
    title: 'Fresh Mint Lemon Cooler',
    category: 'DRINKS',
    subcategory: 'Craft Bar',
    price: 55,
    rate: 5,
    country: 'Cairo, EG',
    in_stock: true,
    description:
      'Chilled sparkling lemonade muddled with garden mint and organic cane syrup.',
  },
  {
    id: 'fallback-dessert-1',
    cover: '/images/dishes/d4.png',
    title: 'Warm Belgian Chocolate Brownie',
    category: 'DESSERTS',
    subcategory: 'Sweet Kitchen',
    price: 95,
    rate: 5,
    country: 'Cairo, EG',
    in_stock: false,
    description:
      'Fudgy dark chocolate brownie served warm with vanilla bean ice cream and roasted hazelnut drizzle.',
  },
]

function normalizeCategory(rawCategory) {
  const upper = String(rawCategory || 'BURGERS').trim().toUpperCase()
  if (upper === 'BURGER') return 'BURGERS'
  if (upper === 'PIZZAS') return 'PIZZA'
  if (upper === 'DRINK') return 'DRINKS'
  if (upper === 'DESSERT') return 'DESSERTS'
  return EDITABLE_CATEGORIES.includes(upper) ? upper : 'BURGERS'
}

export function normalizeMenuRow(row) {
  const numericRate = Number(row.rate)
  const safeRate = Number.isFinite(numericRate)
    ? Math.max(0, Math.min(5, Math.round(numericRate)))
    : 5

  return {
    id: String(row.id),
    title: row.title || row.name || 'Signature Dish',
    description:
      row.description ||
      row.dsc ||
      'Freshly prepared to order in the FoodBaz Cairo kitchen.',
    price: Number(row.price) || 0,
    category: normalizeCategory(row.category),
    subcategory: row.subcategory || 'FoodBaz Kitchen',
    cover: row.image_url || row.image || row.cover || '/images/dishes/d1.png',
    rate: safeRate,
    country: row.country || 'Cairo, EG',
    in_stock: row.in_stock !== false,
    created_at: row.created_at || null,
  }
}

export async function fetchMenuProducts() {
  if (!isSupabaseConfigured || !supabase) {
    return { items: FALLBACK_PRODUCTS, source: 'fallback' }
  }

  try {
    const { data, error } = await supabase
      .from('menu_items')
      .select('*')
      .order('created_at', { ascending: false })

    if (error) {
      throw error
    }

    if (!Array.isArray(data) || data.length === 0) {
      return { items: FALLBACK_PRODUCTS, source: 'fallback' }
    }

    return {
      items: data.map(normalizeMenuRow),
      source: 'supabase',
    }
  } catch (err) {
    console.warn('Falling back to local menu catalog:', err?.message || err)
    return { items: FALLBACK_PRODUCTS, source: 'fallback' }
  }
}

export async function createMenuItem(payload) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_ANON_KEY to .env.')
  }

  const record = {
    title: payload.title.trim(),
    description: payload.description.trim(),
    price: Number(payload.price),
    category: normalizeCategory(payload.category),
    image_url: (payload.image || '/images/dishes/d1.png').trim(),
    in_stock: payload.in_stock !== false,
  }

  const { data, error } = await supabase
    .from('menu_items')
    .insert([record])
    .select()
    .single()

  if (error) throw error
  return normalizeMenuRow(data)
}

export async function updateMenuItem(id, updates) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_ANON_KEY to .env.')
  }

  const patch = {}
  if (updates.title !== undefined) patch.title = updates.title.trim()
  if (updates.description !== undefined) patch.description = updates.description.trim()
  if (updates.price !== undefined) patch.price = Number(updates.price)
  if (updates.category !== undefined) patch.category = normalizeCategory(updates.category)
  if (updates.image_url !== undefined) patch.image_url = updates.image_url.trim()
  if (updates.in_stock !== undefined) patch.in_stock = Boolean(updates.in_stock)

  const { data, error } = await supabase
    .from('menu_items')
    .update(patch)
    .eq('id', id)
    .select()
    .single()

  if (error) throw error
  return normalizeMenuRow(data)
}

export async function deleteMenuItem(id) {
  if (!isSupabaseConfigured || !supabase) {
    throw new Error('Supabase is not configured. Add VITE_SUPABASE_ANON_KEY to .env.')
  }

  const { error } = await supabase.from('menu_items').delete().eq('id', id)
  if (error) throw error
  return true
}
