import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { Trash2, ShoppingCart, Plus, Minus } from 'lucide-react'
import { db, getSessionId } from '../lib/supabase'

export default function Cart() {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadCartItems()
  }, [])

  const loadCartItems = async () => {
    setLoading(true)
    try {
      const sessionId = getSessionId()
      const items = await db.getCartItems(sessionId)
      setCartItems(items)
    } catch (error) {
      console.error('Error loading cart items:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleRemoveItem = async (productId) => {
    try {
      const sessionId = getSessionId()
      await db.removeFromCart(sessionId, productId)
      await loadCartItems()
    } catch (error) {
      console.error('Error removing item:', error)
      alert('Erro ao remover item do carrinho')
    }
  }

  const handleUpdateQuantity = async (productId, newQuantity) => {
    try {
      const sessionId = getSessionId()
      await db.updateCartQuantity(sessionId, productId, newQuantity)
      await loadCartItems()
    } catch (error) {
      console.error('Error updating quantity:', error)
      alert('Erro ao atualizar quantidade')
    }
  }

  const handleClearCart = async () => {
    if (!window.confirm('Tem certeza que deseja limpar o carrinho?')) return

    try {
      const sessionId = getSessionId()
      await db.clearCart(sessionId)
      await loadCartItems()
    } catch (error) {
      console.error('Error clearing cart:', error)
      alert('Erro ao limpar carrinho')
    }
  }

  const formatPrice = (price) => {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL'
    }).format(price)
  }

  const calculateTotal = () => {
    return cartItems.reduce((total, item) => {
      const price = parseFloat(item.products?.price || 0)
      return total + (price * item.quantity)
    }, 0)
  }

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando carrinho...</p>
      </div>
    )
  }

  return (
    <div>
      <h1>Carrinho de Compras</h1>
      
      {cartItems.length === 0 ? (
        <div className="text-center">
          <ShoppingCart size={64} style={{ margin: '2rem auto', opacity: 0.3 }} />
          <h2>Seu carrinho está vazio</h2>
          <p>Adicione alguns produtos para começar!</p>
          <div className="toolbar">
            <Link to="/catalog" className="btn">
              Ver catálogo
            </Link>
            <Link to="/builder" className="btn btn-secondary">
              Montar PC
            </Link>
          </div>
        </div>
      ) : (
        <>
          <div className="card">
            <div className="card-content">
              <div className="toolbar">
                <h2>Itens no carrinho ({cartItems.length})</h2>
                <button 
                  className="btn btn-danger"
                  onClick={handleClearCart}
                >
                  <Trash2 size={16} />
                  Limpar carrinho
                </button>
              </div>

              <div className="product-grid">
                {cartItems.map(item => {
                  const product = item.products
                  if (!product) return null

                  return (
                    <div key={item.id} className="product-card">
                      <img 
                        src={product.image_url || `https://picsum.photos/seed/${product.id}/400/300`}
                        alt={product.name}
                        onError={(e) => {
                          e.target.src = `https://picsum.photos/seed/${product.id}/400/300`
                        }}
                      />
                      <div className="product-info">
                        <h3 className="product-name">{product.name}</h3>
                        <p className="product-price">
                          {formatPrice(product.price)} cada
                        </p>
                        
                        <div className="toolbar" style={{ marginBottom: '1rem' }}>
                          <button
                            className="btn btn-secondary"
                            onClick={() => handleUpdateQuantity(product.id, item.quantity - 1)}
                            disabled={item.quantity <= 1}
                          >
                            <Minus size={16} />
                          </button>
                          
                          <span style={{ padding: '0 1rem', fontWeight: 'bold' }}>
                            {item.quantity}
                          </span>
                          
                          <button
                            className="btn btn-secondary"
                            onClick={() => handleUpdateQuantity(product.id, item.quantity + 1)}
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <p style={{ fontWeight: 'bold', marginBottom: '1rem' }}>
                          Subtotal: {formatPrice(parseFloat(product.price) * item.quantity)}
                        </p>

                        <button
                          className="btn btn-danger"
                          onClick={() => handleRemoveItem(product.id)}
                        >
                          <Trash2 size={16} />
                          Remover
                        </button>
                      </div>
                    </div>
                  )
                })}
              </div>

              <div className="cart-total">
                <h2>Total: {formatPrice(calculateTotal())}</h2>
                <p>Preço baseado nos itens selecionados</p>
              </div>

              <div className="toolbar">
                <Link to="/catalog" className="btn btn-secondary">
                  Continuar comprando
                </Link>
                <Link to="/builder" className="btn btn-secondary">
                  Montar PC
                </Link>
                <button className="btn" disabled>
                  Finalizar compra (em breve)
                </button>
              </div>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
