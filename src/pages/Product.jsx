import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import { ShoppingCart, ArrowLeft } from 'lucide-react'
import { db } from '../lib/supabase'

export default function Product() {
  const { id } = useParams()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (id) {
      loadProduct()
    }
  }, [id])

  const loadProduct = async () => {
    setLoading(true)
    try {
      const productData = await db.getProductById(id)
      setProduct(productData)
    } catch (error) {
      console.error('Error loading product:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleAddToCart = async () => {
    try {
      const sessionId = localStorage.getItem('perfectbuilds_session_id') || 'session_' + Math.random().toString(36).substr(2, 9)
      localStorage.setItem('perfectbuilds_session_id', sessionId)
      
      await db.addToCart(sessionId, product.id)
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

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando produto...</p>
      </div>
    )
  }

  if (!product) {
    return (
      <div className="text-center">
        <h2>Produto não encontrado</h2>
        <p>O produto que você está procurando não existe.</p>
        <Link to="/catalog" className="btn">
          <ArrowLeft size={16} />
          Voltar ao catálogo
        </Link>
      </div>
    )
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/catalog" className="btn btn-secondary">
          <ArrowLeft size={16} />
          Voltar ao catálogo
        </Link>
      </div>

      <div className="card">
        <div className="card-content">
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
            <div>
              <img 
                src={product.image_url || `https://picsum.photos/seed/${product.id}/600/400`}
                alt={product.name}
                style={{ width: '100%', borderRadius: '0.5rem' }}
                onError={(e) => {
                  e.target.src = `https://picsum.photos/seed/${product.id}/600/400`
                }}
              />
            </div>
            
            <div>
              <div className="product-category" style={{ marginBottom: '1rem' }}>
                {product.category.toUpperCase()}
              </div>
              
              <h1 style={{ marginBottom: '1rem' }}>{product.name}</h1>
              
              <div className="product-price" style={{ fontSize: '2rem', marginBottom: '1rem' }}>
                {formatPrice(product.price)}
              </div>

              {product.brand && (
                <p style={{ color: '#64748b', marginBottom: '1rem' }}>
                  <strong>Marca:</strong> {product.brand}
                </p>
              )}

              {product.socket && (
                <p style={{ color: '#64748b', marginBottom: '1rem' }}>
                  <strong>Socket:</strong> {product.socket}
                </p>
              )}

              {product.tdp_watt && (
                <p style={{ color: '#64748b', marginBottom: '1rem' }}>
                  <strong>TDP:</strong> {product.tdp_watt}W
                </p>
              )}

              {product.stock !== undefined && (
                <p style={{ color: product.stock > 0 ? '#059669' : '#ef4444', marginBottom: '1rem' }}>
                  <strong>Estoque:</strong> {product.stock > 0 ? `${product.stock} unidades` : 'Fora de estoque'}
                </p>
              )}

              <div className="toolbar">
                <button 
                  className="btn"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  <ShoppingCart size={16} />
                  Adicionar ao carrinho
                </button>
                
                <Link to="/builder" className="btn btn-secondary">
                  Usar no Builder
                </Link>
              </div>

              {product.stock === 0 && (
                <div className="alert alert-error">
                  <p>Este produto está fora de estoque.</p>
                </div>
              )}
            </div>
          </div>

          {product.description && (
            <div style={{ marginTop: '2rem', paddingTop: '2rem', borderTop: '1px solid #e5e7eb' }}>
              <h3>Descrição</h3>
              <p style={{ lineHeight: 1.7, color: '#64748b' }}>
                {product.description}
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
