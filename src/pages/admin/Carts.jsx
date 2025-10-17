import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  ShoppingCart, 
  Trash2, 
  Eye, 
  User,
  Calendar,
  Package
} from 'lucide-react'
import { db } from '../../lib/supabase'

export default function CartsAdmin() {
  const [cartSessions, setCartSessions] = useState([])
  const [loading, setLoading] = useState(true)
  const [selectedSession, setSelectedSession] = useState(null)
  const [sessionItems, setSessionItems] = useState([])

  useEffect(() => {
    loadCartSessions()
  }, [])

  const loadCartSessions = async () => {
    setLoading(true)
    try {
      // Get all cart items grouped by session
      const { data, error } = await db.supabase
        .from('cart_items')
        .select(`
          session_id,
          created_at,
          products (
            id,
            name,
            price,
            category,
            brand
          )
        `)
        .order('created_at', { ascending: false })

      if (error) throw error

      // Group by session_id
      const sessionsMap = new Map()
      
      data?.forEach(item => {
        const sessionId = item.session_id
        if (!sessionsMap.has(sessionId)) {
          sessionsMap.set(sessionId, {
            session_id: sessionId,
            created_at: item.created_at,
            items: [],
            total: 0,
            item_count: 0
          })
        }
        
        const session = sessionsMap.get(sessionId)
        if (item.products) {
          session.items.push(item.products)
          session.total += parseFloat(item.products.price)
          session.item_count++
        }
      })

      setCartSessions(Array.from(sessionsMap.values()))
    } catch (error) {
      console.error('Error loading cart sessions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleViewSession = async (sessionId) => {
    try {
      const items = await db.getCartItems(sessionId)
      setSessionItems(items)
      setSelectedSession(sessionId)
    } catch (error) {
      console.error('Error loading session items:', error)
    }
  }

  const handleClearSession = async (sessionId) => {
    if (!window.confirm(`Tem certeza que deseja limpar o carrinho da sessão ${sessionId}?`)) return

    try {
      await db.clearCart(sessionId)
      alert('Carrinho limpo com sucesso!')
      loadCartSessions()
      if (selectedSession === sessionId) {
        setSelectedSession(null)
        setSessionItems([])
      }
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

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('pt-BR')
  }

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando carrinhos...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/admin" className="btn btn-secondary">
          ← Voltar ao Dashboard
        </Link>
        <h1>Gerenciar Carrinhos</h1>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: selectedSession ? '1fr 1fr' : '1fr', gap: '2rem' }}>
        
        {/* Cart Sessions List */}
        <div className="card">
          <div className="card-content">
            <h2>Carrinhos Ativos ({cartSessions.length})</h2>
            
            {cartSessions.length === 0 ? (
              <div className="text-center">
                <ShoppingCart size={64} style={{ margin: '2rem auto', opacity: 0.3 }} />
                <h3>Nenhum carrinho ativo</h3>
                <p>Os carrinhos aparecerão aqui quando os usuários adicionarem produtos.</p>
              </div>
            ) : (
              <div style={{ maxHeight: '600px', overflowY: 'auto' }}>
                {cartSessions.map((session, index) => (
                  <div 
                    key={session.session_id} 
                    className="card" 
                    style={{ 
                      marginBottom: '1rem',
                      border: selectedSession === session.session_id ? '2px solid #3b82f6' : '1px solid #e5e7eb'
                    }}
                  >
                    <div className="card-content">
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                        <div>
                          <h3 style={{ margin: 0, fontSize: '1rem' }}>
                            Sessão {session.session_id.substring(0, 12)}...
                          </h3>
                          <p style={{ color: '#64748b', fontSize: '0.875rem', margin: '0.25rem 0' }}>
                            <Calendar size={14} style={{ marginRight: '0.25rem' }} />
                            {formatDate(session.created_at)}
                          </p>
                        </div>
                        <div style={{ textAlign: 'right' }}>
                          <p style={{ margin: 0, fontWeight: 'bold', color: '#059669' }}>
                            {formatPrice(session.total)}
                          </p>
                          <p style={{ margin: 0, fontSize: '0.875rem', color: '#64748b' }}>
                            {session.item_count} item(s)
                          </p>
                        </div>
                      </div>

                      <div style={{ marginBottom: '1rem' }}>
                        <h4 style={{ margin: '0 0 0.5rem 0', fontSize: '0.875rem', color: '#64748b' }}>
                          Produtos:
                        </h4>
                        <div style={{ maxHeight: '100px', overflowY: 'auto' }}>
                          {session.items.map((product, idx) => (
                            <div key={idx} style={{ 
                              display: 'flex', 
                              justifyContent: 'space-between', 
                              fontSize: '0.875rem',
                              padding: '0.25rem 0',
                              borderBottom: idx < session.items.length - 1 ? '1px solid #f3f4f6' : 'none'
                            }}>
                              <span>{product.name}</span>
                              <span style={{ fontWeight: 'bold' }}>{formatPrice(product.price)}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="toolbar">
                        <button 
                          className="btn btn-secondary"
                          onClick={() => handleViewSession(session.session_id)}
                        >
                          <Eye size={16} />
                          Ver Detalhes
                        </button>
                        <button 
                          className="btn btn-danger"
                          onClick={() => handleClearSession(session.session_id)}
                        >
                          <Trash2 size={16} />
                          Limpar
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Session Details */}
        {selectedSession && (
          <div className="card">
            <div className="card-content">
              <div className="toolbar">
                <h2>Detalhes da Sessão</h2>
                <button 
                  className="btn btn-secondary"
                  onClick={() => {
                    setSelectedSession(null)
                    setSessionItems([])
                  }}
                >
                  Fechar
                </button>
              </div>

              <div style={{ marginBottom: '1rem' }}>
                <p><strong>Sessão:</strong> {selectedSession}</p>
                <p><strong>Total de itens:</strong> {sessionItems.length}</p>
                <p><strong>Valor total:</strong> {formatPrice(sessionItems.reduce((total, item) => total + (parseFloat(item.products?.price || 0) * item.quantity), 0))}</p>
              </div>

              <div style={{ maxHeight: '400px', overflowY: 'auto' }}>
                {sessionItems.map((item, index) => {
                  const product = item.products
                  if (!product) return null

                  return (
                    <div key={index} className="card" style={{ marginBottom: '1rem' }}>
                      <div className="card-content">
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                          <h4 style={{ margin: 0 }}>{product.name}</h4>
                          <span style={{ 
                            background: '#eff6ff', 
                            color: '#3b82f6', 
                            padding: '0.25rem 0.5rem', 
                            borderRadius: '0.25rem',
                            fontSize: '0.75rem'
                          }}>
                            {product.category}
                          </span>
                        </div>
                        
                        {product.brand && (
                          <p style={{ color: '#64748b', fontSize: '0.875rem', margin: '0.25rem 0' }}>
                            <strong>Marca:</strong> {product.brand}
                          </p>
                        )}

                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div>
                            <p style={{ margin: 0, color: '#64748b', fontSize: '0.875rem' }}>
                              Quantidade: <strong>{item.quantity}</strong>
                            </p>
                            <p style={{ margin: 0, color: '#059669', fontWeight: 'bold' }}>
                              {formatPrice(parseFloat(product.price) * item.quantity)}
                            </p>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {sessionItems.length === 0 && (
                <div className="text-center">
                  <Package size={48} style={{ margin: '1rem auto', opacity: 0.3 }} />
                  <p>Nenhum item encontrado nesta sessão.</p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
