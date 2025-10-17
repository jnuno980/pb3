import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Package, 
  Tag, 
  Settings, 
  ShoppingCart, 
  Users, 
  TrendingUp,
  Info,
  Database
} from 'lucide-react'
import { db } from '../../lib/supabase'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalCategories: 0,
    totalCartItems: 0,
    activeProducts: 0
  })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    loadStats()
  }, [])

  const loadStats = async () => {
    try {
      const [products, categories, cartItems] = await Promise.all([
        db.getProducts({ limit: 1000 }),
        db.getCategories(),
        db.getCartItems('all_sessions') // This would need a custom query
      ])

      const activeProducts = products.filter(p => p.is_active).length

      setStats({
        totalProducts: products.length,
        totalCategories: categories.length,
        totalCartItems: cartItems.length,
        activeProducts
      })
    } catch (error) {
      console.error('Error loading stats:', error)
    } finally {
      setLoading(false)
    }
  }

  const adminMenuItems = [
    {
      title: 'Produtos',
      description: 'Gerenciar catálogo de produtos e componentes',
      icon: Package,
      link: '/admin/products',
      color: 'bg-blue-500'
    },
    {
      title: 'Categorias',
      description: 'Organizar produtos por categorias',
      icon: Tag,
      link: '/admin/categories',
      color: 'bg-green-500'
    },
    {
      title: 'Compatibilidade',
      description: 'Configurar regras de compatibilidade entre componentes',
      icon: Settings,
      link: '/admin/compatibility',
      color: 'bg-purple-500'
    },
    {
      title: 'Carrinhos',
      description: 'Visualizar e gerenciar carrinhos ativos',
      icon: ShoppingCart,
      link: '/admin/carts',
      color: 'bg-orange-500'
    }
  ]

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando dashboard...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="toolbar">
        <h1>Painel Administrativo</h1>
        <Link to="/" className="btn btn-secondary">
          Voltar ao Site
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="card-grid" style={{ marginBottom: '2rem' }}>
        <div className="card">
          <div className="card-content text-center">
            <Package size={32} style={{ margin: '0 auto 1rem', color: '#3b82f6' }} />
            <h3>{stats.totalProducts}</h3>
            <p>Total de Produtos</p>
            <small style={{ color: '#059669' }}>{stats.activeProducts} ativos</small>
          </div>
        </div>

        <div className="card">
          <div className="card-content text-center">
            <Tag size={32} style={{ margin: '0 auto 1rem', color: '#10b981' }} />
            <h3>{stats.totalCategories}</h3>
            <p>Categorias</p>
          </div>
        </div>

        <div className="card">
          <div className="card-content text-center">
            <ShoppingCart size={32} style={{ margin: '0 auto 1rem', color: '#f59e0b' }} />
            <h3>{stats.totalCartItems}</h3>
            <p>Itens em Carrinhos</p>
          </div>
        </div>

        <div className="card">
          <div className="card-content text-center">
            <TrendingUp size={32} style={{ margin: '0 auto 1rem', color: '#8b5cf6' }} />
            <h3>100%</h3>
            <p>Sistema Ativo</p>
          </div>
        </div>
      </div>

      {/* Admin Menu */}
      <div className="card">
        <div className="card-content">
          <h2>Gerenciamento do Sistema</h2>
          <p>Escolha uma das opções abaixo para gerenciar o conteúdo do site:</p>
          
          <div className="card-grid">
            {adminMenuItems.map((item, index) => (
              <Link key={index} to={item.link} className="card" style={{ textDecoration: 'none', color: 'inherit' }}>
                <div className="card-content">
                  <div style={{ display: 'flex', alignItems: 'center', marginBottom: '1rem' }}>
                    <div style={{ 
                      background: item.color, 
                      borderRadius: '0.5rem', 
                      padding: '0.75rem',
                      marginRight: '1rem'
                    }}>
                      <item.icon size={24} color="white" />
                    </div>
                    <div>
                      <h3 style={{ margin: 0 }}>{item.title}</h3>
                    </div>
                  </div>
                  <p style={{ color: '#64748b', margin: 0 }}>{item.description}</p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="card">
        <div className="card-content">
          <h2>Ações Rápidas</h2>
          <div className="toolbar">
            <Link to="/admin/products?action=add" className="btn">
              <Package size={16} />
              Adicionar Produto
            </Link>
            <Link to="/admin/categories?action=add" className="btn btn-secondary">
              <Tag size={16} />
              Nova Categoria
            </Link>
            <Link to="/admin/compatibility?action=add" className="btn btn-secondary">
              <Settings size={16} />
              Nova Regra
            </Link>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="card">
        <div className="card-content">
          <h2>
            <Info size={20} style={{ marginRight: '0.5rem' }} />
            Guia Rápido
          </h2>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
            <div>
              <h4>Produtos</h4>
              <ul style={{ paddingLeft: '1.5rem', color: '#64748b' }}>
                <li>Adicione novos componentes de PC</li>
                <li>Configure preços e estoque</li>
                <li>Defina especificações técnicas</li>
                <li>Gerencie imagens e descrições</li>
              </ul>
            </div>
            <div>
              <h4>Categorias</h4>
              <ul style={{ paddingLeft: '1.5rem', color: '#64748b' }}>
                <li>Organize produtos por tipo</li>
                <li>Crie categorias personalizadas</li>
                <li>Defina slugs para URLs</li>
              </ul>
            </div>
            <div>
              <h4>Compatibilidade</h4>
              <ul style={{ paddingLeft: '1.5rem', color: '#64748b' }}>
                <li>Configure regras de compatibilidade</li>
                <li>Evite erros na montagem</li>
                <li>Melhore a experiência do usuário</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
