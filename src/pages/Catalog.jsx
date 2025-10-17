import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Search } from 'lucide-react'
import { db } from '../lib/supabase'

export default function Catalog() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [filters, setFilters] = useState({
    q: '',
    category: '',
    min: '',
    max: '',
    brand: ''
  })

  useEffect(() => {
    loadData()
  }, [])

  useEffect(() => {
    loadProducts()
  }, [filters])

  const loadData = async () => {
    try {
      const [categoriesData] = await Promise.all([
        db.getCategories()
      ])
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error loading data:', error)
    }
  }

  const loadProducts = async () => {
    setLoading(true)
    try {
      const productsData = await db.getProducts(filters)
      setProducts(productsData)
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({
      ...prev,
      [key]: value
    }))
  }

  const handleAddToCart = async (productId) => {
    try {
      const sessionId = localStorage.getItem('perfectbuilds_session_id') || 'session_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('perfectbuilds_session_id', sessionId)
      
      await db.addToCart(sessionId, productId)
      alert('Produto adicionado ao carrinho!')
    } catch (error) {
      console.error('Error adding to cart:', error)
      alert('Erro ao adicionar produto ao carrinho')
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  // Get unique brands from products
  const brands = [...new Set(products.map(p => p.brand).filter(Boolean))].sort()

  return (
    <div>
      <h1>Catálogo de Produtos</h1>
      
      {/* Filters */}
      <div className="card">
        <div className="card-content">
          <div className="toolbar">
            <div className="form-group" style={{ flex: 1, margin: 0 }}>
              <input
                type="search"
                placeholder="Buscar produtos..."
                value={filters.q}
                onChange={(e) => handleFilterChange('q', e.target.value)}
                style={{ margin: 0 }}
              />
            </div>
            
            <select
              value={filters.category}
              onChange={(e) => handleFilterChange('category', e.target.value)}
            >
              <option value="">Todas as categorias</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.slug}>
                  {cat.name}
                </option>
              ))}
            </select>

            <select
              value={filters.brand}
              onChange={(e) => handleFilterChange('brand', e.target.value)}
            >
              <option value="">Todas as marcas</option>
              {brands.map(brand => (
                <option key={brand} value={brand}>
                  {brand}
                </option>
              ))}
            </select>

            <input
              type="number"
              placeholder="Preço mínimo"
              value={filters.min}
              onChange={(e) => handleFilterChange('min', e.target.value)}
              step="0.01"
            />

            <input
              type="number"
              placeholder="Preço máximo"
              value={filters.max}
              onChange={(e) => handleFilterChange('max', e.target.value)}
              step="0.01"
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {loading ? (
        <div className="loading">
          <p>Carregando produtos...</p>
        </div>
      ) : (
        <div className="product-grid">
          {products.map(product => (
            <div key={product.id} className="product-card">
              <img 
                src={product.image_url || `https://picsum.photos/seed/${product.id}/400/300`} 
                alt={product.name}
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${product.id}/400/300`
                }}
              />
              <div className="product-info">
                <div className="product-category">
                  {categories.find(c => c.slug === product.category)?.name || product.category}
                </div>
                <h3 className="product-name">{product.name}</h3>
                <p className="product-price">{formatPrice(product.price)}</p>
                {product.brand && (
                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    {product.brand}
                  </p>
                )}
                {product.description && (
                  <p style={{ fontSize: '0.875rem', color: '#64748b', marginBottom: '1rem' }}>
                    {product.description.substring(0, 100)}...
                  </p>
                )}
                <div className="toolbar">
                  <Link to={`/product/${product.id}`} className="btn btn-secondary">
                    Ver detalhes
                  </Link>
                  <button 
                    className="btn"
                    onClick={() => handleAddToCart(product.id)}
                  >
                    <ShoppingCart size={16} />
                    Adicionar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!loading && products.length === 0 && (
        <div className="text-center">
          <p>Nenhum produto encontrado com os filtros aplicados.</p>
        </div>
      )}
    </div>
  )
}
