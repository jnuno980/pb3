import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, AlertTriangle } from 'lucide-react'
import { db } from '../lib/supabase'

const BUILDER_CATEGORIES = {
  cpu: 'CPU',
  motherboard: 'Motherboard', 
  gpu: 'GPU',
  ram: 'RAM',
  storage: 'Storage',
  psu: 'PSU',
  case: 'Case'
}

export default function Builder() {
  const [products, setProducts] = useState({})
  const [selected, setSelected] = useState({})
  const [warnings, setWarnings] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadProducts()
  }, [])

  useEffect(() => {
    checkCompatibility()
  }, [selected])

  const loadProducts = async () => {
    setLoading(true)
    try {
      const productsByCategory = {}
      
      for (const [categorySlug] of Object.entries(BUILDER_CATEGORIES)) {
        const categoryProducts = await db.getProducts({ category: categorySlug })
        productsByCategory[categorySlug] = categoryProducts
      }
      
      setProducts(productsByCategory)
    } catch (error) {
      console.error('Error loading products:', error)
    } finally {
      setLoading(false)
    }
  }

  const checkCompatibility = async () => {
    const newWarnings = []

    // Check CPU and Motherboard socket compatibility
    if (selected.cpu && selected.motherboard) {
      try {
        const [cpu, mobo] = await Promise.all([
          db.getProductById(selected.cpu),
          db.getProductById(selected.motherboard)
        ])

        if (cpu && mobo && cpu.socket && mobo.socket && cpu.socket !== mobo.socket) {
          newWarnings.push(`CPU (${cpu.socket}) e Placa-mãe (${mobo.socket}) possuem sockets diferentes.`)
        }
      } catch (error) {
        console.error('Error checking compatibility:', error)
      }
    }

    setWarnings(newWarnings)
  }

  const handleSelectionChange = (category, productId) => {
    setSelected(prev => ({
      ...prev,
      [category]: productId || null
    }))
  }

  const handleAddBuildToCart = async () => {
    try {
      const sessionId = localStorage.getItem('perfectbuilds_session_id') || 'session_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('perfectbuilds_session_id', sessionId)

      const selectedProducts = Object.values(selected).filter(Boolean)
      
      for (const productId of selectedProducts) {
        await db.addToCart(sessionId, productId)
      }

      alert(`Build adicionada ao carrinho! ${selectedProducts.length} produtos adicionados.`)
    } catch (error) {
      console.error('Error adding build to cart:', error)
      alert('Erro ao adicionar build ao carrinho')
    }
  }

  const calculateTotal = async () => {
    const selectedProducts = Object.values(selected).filter(Boolean)
    if (selectedProducts.length === 0) return 0

    try {
      const productsData = await db.getProductsByIds(selectedProducts)
      return productsData.reduce((total, product) => total + parseFloat(product.price), 0)
    } catch (error) {
      console.error('Error calculating total:', error)
      return 0
    }
  }

  const [total, setTotal] = useState(0)

  useEffect(() => {
    const updateTotal = async () => {
      const newTotal = await calculateTotal()
      setTotal(newTotal)
    }
    updateTotal()
  }, [selected])

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando produtos...</p>
      </div>
    )
  }

  return (
    <div>
      <h1>Montar PC</h1>
      <p>Selecione os componentes para seu PC e veja o orçamento total.</p>

      {/* Component Selection */}
      <div className="builder-grid">
        {Object.entries(BUILDER_CATEGORIES).map(([categorySlug, categoryName]) => (
          <div key={categorySlug} className="builder-category">
            <h3>{categoryName}</h3>
            <select
              value={selected[categorySlug] || ''}
              onChange={(e) => handleSelectionChange(categorySlug, e.target.value)}
            >
              <option value="">Selecione um {categoryName.toLowerCase()}</option>
              {products[categorySlug]?.map(product => (
                <option key={product.id} value={product.id}>
                  {product.name} - {formatPrice(product.price)}
                </option>
              ))}
            </select>
          </div>
        ))}
      </div>

      {/* Warnings */}
      {warnings.length > 0 && (
        <div className="alert alert-warning">
          <AlertTriangle size={20} />
          <div>
            <strong>Avisos de compatibilidade:</strong>
            {warnings.map((warning, index) => (
              <p key={index}>{warning}</p>
            ))}
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="card">
        <div className="card-content">
          <div className="toolbar">
            <button 
              className="btn"
              onClick={() => setSelected({})}
            >
              Limpar seleção
            </button>
            
            {Object.values(selected).some(Boolean) && (
              <button 
                className="btn"
                onClick={handleAddBuildToCart}
              >
                <ShoppingCart size={16} />
                Adicionar build ao carrinho
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Total */}
      {total > 0 && (
        <div className="card">
          <div className="card-content text-center">
            <h2>Total estimado: {formatPrice(total)}</h2>
            <p>Preço baseado nos componentes selecionados</p>
          </div>
        </div>
      )}

      {/* Selected Components Summary */}
      {Object.values(selected).some(Boolean) && (
        <div className="card">
          <div className="card-content">
            <h3>Componentes selecionados:</h3>
            <div className="product-grid">
              {Object.entries(selected).map(([category, productId]) => {
                if (!productId || !products[category]) return null
                
                const product = products[category].find(p => p.id === productId)
                if (!product) return null

                return (
                  <div key={productId} className="card">
                    <div className="card-content">
                      <h4>{product.name}</h4>
                      <p>{formatPrice(product.price)}</p>
                      <small>{category.toUpperCase()}</small>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
