import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Eye, 
  Package, 
  Info,
  Save,
  X
} from 'lucide-react'
import { db } from '../../lib/supabase'

export default function ProductsAdmin() {
  const [products, setProducts] = useState([])
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingProduct, setEditingProduct] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    price: '',
    image_url: '',
    category: '',
    brand: '',
    socket: '',
    tdp_watt: '',
    description: '',
    stock: '',
    is_active: true
  })

  useEffect(() => {
    loadData()
  }, [])

  const loadData = async () => {
    setLoading(true)
    try {
      const [productsData, categoriesData] = await Promise.all([
        db.getProducts({ limit: 1000 }),
        db.getCategories()
      ])
      setProducts(productsData)
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error loading data:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value, type, checked } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      price: '',
      image_url: '',
      category: '',
      brand: '',
      socket: '',
      tdp_watt: '',
      description: '',
      stock: '',
      is_active: true
    })
    setEditingProduct(null)
    setShowAddForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // Validate required fields
      if (!formData.name || !formData.price || !formData.category) {
        alert('Por favor, preencha todos os campos obrigatórios.')
        return
      }

      const productData = {
        ...formData,
        price: parseFloat(formData.price),
        tdp_watt: formData.tdp_watt ? parseInt(formData.tdp_watt) : null,
        stock: formData.stock ? parseInt(formData.stock) : 0
      }

      if (editingProduct) {
        // Update existing product
        const { error } = await db.supabase
          .from('products')
          .update(productData)
          .eq('id', editingProduct.id)
        
        if (error) throw error
        alert('Produto atualizado com sucesso!')
      } else {
        // Add new product
        const { error } = await db.supabase
          .from('products')
          .insert([productData])
        
        if (error) throw error
        alert('Produto adicionado com sucesso!')
      }

      resetForm()
      loadData()
    } catch (error) {
      console.error('Error saving product:', error)
      alert('Erro ao salvar produto: ' + error.message)
    }
  }

  const handleEdit = (product) => {
    setFormData({
      name: product.name,
      price: product.price.toString(),
      image_url: product.image_url || '',
      category: product.category,
      brand: product.brand || '',
      socket: product.socket || '',
      tdp_watt: product.tdp_watt ? product.tdp_watt.toString() : '',
      description: product.description || '',
      stock: product.stock ? product.stock.toString() : '0',
      is_active: product.is_active
    })
    setEditingProduct(product)
    setShowAddForm(true)
  }

  const handleDelete = async (product) => {
    if (!window.confirm(`Tem certeza que deseja excluir o produto "${product.name}"?`)) return

    try {
      const { error } = await db.supabase
        .from('products')
        .delete()
        .eq('id', product.id)
      
      if (error) throw error
      alert('Produto excluído com sucesso!')
      loadData()
    } catch (error) {
      console.error('Error deleting product:', error)
      alert('Erro ao excluir produto: ' + error.message)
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
        <p>Carregando produtos...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/admin" className="btn btn-secondary">
          ← Voltar ao Dashboard
        </Link>
        <h1>Gerenciar Produtos</h1>
        <button 
          className="btn"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={16} />
          Adicionar Produto
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-content">
            <div className="toolbar">
              <h2>{editingProduct ? 'Editar Produto' : 'Adicionar Novo Produto'}</h2>
              <button 
                className="btn btn-secondary"
                onClick={resetForm}
              >
                <X size={16} />
                Cancelar
              </button>
            </div>

            <form onSubmit={handleSubmit}>
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1rem' }}>
                
                {/* Basic Information */}
                <div>
                  <h3>Informações Básicas</h3>
                  
                  <div className="form-group">
                    <label htmlFor="name">
                      Nome do Produto *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Nome completo do produto (ex: AMD Ryzen 5 5600X)" />
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ex: AMD Ryzen 5 5600X"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="price">
                      Preço (R$) *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Preço em reais, use ponto para decimais (ex: 899.90)" />
                    </label>
                    <input
                      type="number"
                      id="price"
                      name="price"
                      value={formData.price}
                      onChange={handleInputChange}
                      placeholder="899.90"
                      step="0.01"
                      min="0"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="category">
                      Categoria *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Tipo do componente (cpu, motherboard, gpu, etc.)" />
                    </label>
                    <select
                      id="category"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Selecione uma categoria</option>
                      {categories.map(cat => (
                        <option key={cat.id} value={cat.slug}>
                          {cat.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="brand">
                      Marca
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Fabricante do produto (ex: AMD, Intel, NVIDIA)" />
                    </label>
                    <input
                      type="text"
                      id="brand"
                      name="brand"
                      value={formData.brand}
                      onChange={handleInputChange}
                      placeholder="Ex: AMD"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="stock">
                      Estoque
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Quantidade disponível em estoque" />
                    </label>
                    <input
                      type="number"
                      id="stock"
                      name="stock"
                      value={formData.stock}
                      onChange={handleInputChange}
                      placeholder="10"
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'flex', alignItems: 'center' }}>
                      <input
                        type="checkbox"
                        name="is_active"
                        checked={formData.is_active}
                        onChange={handleInputChange}
                        style={{ marginRight: '0.5rem' }}
                      />
                      Produto ativo
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Produtos inativos não aparecem no catálogo público" />
                    </label>
                  </div>
                </div>

                {/* Technical Specifications */}
                <div>
                  <h3>Especificações Técnicas</h3>
                  
                  <div className="form-group">
                    <label htmlFor="socket">
                      Socket
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Tipo de socket (ex: AM4, LGA1700) - importante para CPU e Motherboard" />
                    </label>
                    <input
                      type="text"
                      id="socket"
                      name="socket"
                      value={formData.socket}
                      onChange={handleInputChange}
                      placeholder="Ex: AM4"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="tdp_watt">
                      TDP/Potência (Watts)
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Consumo de energia em watts - importante para dimensionar a fonte" />
                    </label>
                    <input
                      type="number"
                      id="tdp_watt"
                      name="tdp_watt"
                      value={formData.tdp_watt}
                      onChange={handleInputChange}
                      placeholder="65"
                      min="0"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="image_url">
                      URL da Imagem
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Link para imagem do produto (opcional - será gerada automaticamente se vazio)" />
                    </label>
                    <input
                      type="url"
                      id="image_url"
                      name="image_url"
                      value={formData.image_url}
                      onChange={handleInputChange}
                      placeholder="https://exemplo.com/imagem.jpg"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">
                      Descrição
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Descrição detalhada do produto, especificações técnicas, etc." />
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Descreva as principais características do produto..."
                      rows="4"
                      style={{
                        width: '100%',
                        padding: '0.75rem',
                        border: '1px solid #d1d5db',
                        borderRadius: '0.5rem',
                        fontSize: '1rem',
                        resize: 'vertical'
                      }}
                    />
                  </div>
                </div>
              </div>

              <div className="toolbar">
                <button type="submit" className="btn">
                  <Save size={16} />
                  {editingProduct ? 'Atualizar Produto' : 'Adicionar Produto'}
                </button>
                <button type="button" className="btn btn-secondary" onClick={resetForm}>
                  <X size={16} />
                  Cancelar
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Products List */}
      <div className="card">
        <div className="card-content">
          <h2>Lista de Produtos ({products.length})</h2>
          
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
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '0.5rem' }}>
                    <h3 className="product-name">{product.name}</h3>
                    <span style={{
                      background: product.is_active ? '#d1fae5' : '#fee2e2',
                      color: product.is_active ? '#065f46' : '#991b1b',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: 'bold'
                    }}>
                      {product.is_active ? 'ATIVO' : 'INATIVO'}
                    </span>
                  </div>
                  
                  <p className="product-price">{formatPrice(product.price)}</p>
                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                    <strong>Categoria:</strong> {product.category}
                  </p>
                  {product.brand && (
                    <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '0.5rem' }}>
                      <strong>Marca:</strong> {product.brand}
                    </p>
                  )}
                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    <strong>Estoque:</strong> {product.stock} unidades
                  </p>

                  <div className="toolbar">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleEdit(product)}
                    >
                      <Edit size={16} />
                      Editar
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(product)}
                    >
                      <Trash2 size={16} />
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {products.length === 0 && (
            <div className="text-center">
              <Package size={64} style={{ margin: '2rem auto', opacity: 0.3 }} />
              <h3>Nenhum produto encontrado</h3>
              <p>Adicione seu primeiro produto para começar!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
