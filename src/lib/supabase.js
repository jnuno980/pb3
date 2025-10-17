import { createClient } from '@supabase/supabase-js'

// Supabase configuration
const supabaseUrl = process.env.REACT_APP_SUPABASE_URL || 'your-supabase-url'
const supabaseAnonKey = process.env.REACT_APP_SUPABASE_ANON_KEY || 'your-supabase-anon-key'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

// Database functions
export const db = {
  // Products
  async getProducts(filters = {}) {
    let query = supabase
      .from('products')
      .select('*')
      .eq('is_active', true)
      .order('price', { ascending: true })

    if (filters.category) {
      query = query.eq('category', filters.category)
    }

    if (filters.q) {
      query = query.ilike('name', `%${filters.q}%`)
    }

    if (filters.min) {
      query = query.gte('price', filters.min)
    }

    if (filters.max) {
      query = query.lte('price', filters.max)
    }

    if (filters.brand) {
      query = query.eq('brand', filters.brand)
    }

    if (filters.limit) {
      query = query.limit(filters.limit)
    }

    const { data, error } = await query

    if (error) {
      console.error('Error fetching products:', error)
      return []
    }

    return data || []
  },

  async getProductById(id) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .eq('id', id)
      .eq('is_active', true)
      .single()

    if (error) {
      console.error('Error fetching product:', error)
      return null
    }

    return data
  },

  async getProductsByIds(ids) {
    const { data, error } = await supabase
      .from('products')
      .select('*')
      .in('id', ids)
      .eq('is_active', true)

    if (error) {
      console.error('Error fetching products by IDs:', error)
      return []
    }

    return data || []
  },

  // Categories
  async getCategories() {
    const { data, error } = await supabase
      .from('categories')
      .select('*')
      .order('name')

    if (error) {
      console.error('Error fetching categories:', error)
      return []
    }

    return data || []
  },

  // Cart
  async getCartItems(sessionId) {
    const { data, error } = await supabase
      .from('cart_items')
      .select(`
        *,
        products (*)
      `)
      .eq('session_id', sessionId)

    if (error) {
      console.error('Error fetching cart items:', error)
      return []
    }

    return data || []
  },

  async addToCart(sessionId, productId, quantity = 1) {
    const { data, error } = await supabase
      .from('cart_items')
      .upsert({
        session_id: sessionId,
        product_id: productId,
        quantity: quantity
      }, {
        onConflict: 'session_id,product_id'
      })

    if (error) {
      console.error('Error adding to cart:', error)
      return false
    }

    return true
  },

  async removeFromCart(sessionId, productId) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('session_id', sessionId)
      .eq('product_id', productId)

    if (error) {
      console.error('Error removing from cart:', error)
      return false
    }

    return true
  },

  async updateCartQuantity(sessionId, productId, quantity) {
    if (quantity <= 0) {
      return this.removeFromCart(sessionId, productId)
    }

    const { error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('session_id', sessionId)
      .eq('product_id', productId)

    if (error) {
      console.error('Error updating cart quantity:', error)
      return false
    }

    return true
  },

  async clearCart(sessionId) {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('session_id', sessionId)

    if (error) {
      console.error('Error clearing cart:', error)
      return false
    }

    return true
  },

  // Compatibility
  async checkCompatibility(typeA, valueA, typeB, valueB) {
    const { data, error } = await supabase
      .from('compatibility')
      .select('is_compatible')
      .eq('type_a', typeA)
      .eq('value_a', valueA)
      .eq('type_b', typeB)
      .eq('value_b', valueB)
      .single()

    if (error) {
      // If no compatibility rule found, assume compatible
      return true
    }

    return data?.is_compatible ?? true
  }
}

// Session management
export function generateSessionId() {
  return 'session_' + Math.random().toString(36).substr(2, 9) + Date.now().toString(36)
}

export function getSessionId() {
  let sessionId = localStorage.getItem('perfectbuilds_session_id')
  if (!sessionId) {
    sessionId = generateSessionId()
    localStorage.setItem('perfectbuilds_session_id', sessionId)
  }
  return sessionId
}
