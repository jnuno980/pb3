import { Link, useLocation } from 'react-router-dom'
import { ShoppingCart } from 'lucide-react'

export default function Header() {
  const location = useLocation()

  const isActive = (path) => {
    return location.pathname === path ? 'active' : ''
  }

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <Link to="/" className="brand">
            PerfectBuilds
          </Link>
          
          <nav className="nav">
            <Link to="/catalog" className={isActive('/catalog')}>
              Catálogo
            </Link>
            <Link to="/builder" className={isActive('/builder')}>
              Montar PC
            </Link>
            <Link to="/cart" className={isActive('/cart')}>
              <ShoppingCart size={16} />
              Carrinho
            </Link>
            <Link to="/admin" className={isActive('/admin')} style={{ 
              background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
              color: 'white',
              borderRadius: '0.375rem'
            }}>
              Admin
            </Link>
          </nav>
        </div>
      </div>
    </header>
  )
}
