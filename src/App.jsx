import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import Builder from './pages/Builder'
import Cart from './pages/Cart'
import Product from './pages/Product'

// Admin Pages
import AdminDashboard from './pages/admin/Dashboard'
import ProductsAdmin from './pages/admin/Products'
import CategoriesAdmin from './pages/admin/Categories'
import CompatibilityAdmin from './pages/admin/Compatibility'
import CartsAdmin from './pages/admin/Carts'

function App() {
  return (
    <Router>
      <Layout>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/catalog" element={<Catalog />} />
          <Route path="/builder" element={<Builder />} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/product/:id" element={<Product />} />
          
          {/* Admin Routes */}
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/products" element={<ProductsAdmin />} />
          <Route path="/admin/categories" element={<CategoriesAdmin />} />
          <Route path="/admin/compatibility" element={<CompatibilityAdmin />} />
          <Route path="/admin/carts" element={<CartsAdmin />} />
        </Routes>
      </Layout>
    </Router>
  )
}

export default App
