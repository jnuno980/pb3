import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Tag, 
  Info,
  Save,
  X
} from 'lucide-react'
import { db } from '../../lib/supabase'

export default function CategoriesAdmin() {
  const [categories, setCategories] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingCategory, setEditingCategory] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    name: '',
    slug: '',
    description: ''
  })

  useEffect(() => {
    loadCategories()
  }, [])

  const loadCategories = async () => {
    setLoading(true)
    try {
      const categoriesData = await db.getCategories()
      setCategories(categoriesData)
    } catch (error) {
      console.error('Error loading categories:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleInputChange = (e) => {
    const { name, value } = e.target
    
    setFormData(prev => ({
      ...prev,
      [name]: value,
      // Auto-generate slug from name
      ...(name === 'name' && { slug: value.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') })
    }))
  }

  const resetForm = () => {
    setFormData({
      name: '',
      slug: '',
      description: ''
    })
    setEditingCategory(null)
    setShowAddForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // Validate required fields
      if (!formData.name || !formData.slug) {
        alert('Por favor, preencha todos os campos obrigatórios.')
        return
      }

      // Check if slug already exists (for new categories)
      if (!editingCategory) {
        const existingCategory = categories.find(cat => cat.slug === formData.slug)
        if (existingCategory) {
          alert('Já existe uma categoria com este slug. Escolha outro nome.')
          return
        }
      }

      if (editingCategory) {
        // Update existing category
        const { error } = await db.supabase
          .from('categories')
          .update(formData)
          .eq('id', editingCategory.id)
        
        if (error) throw error
        alert('Categoria atualizada com sucesso!')
      } else {
        // Add new category
        const { error } = await db.supabase
          .from('categories')
          .insert([formData])
        
        if (error) throw error
        alert('Categoria adicionada com sucesso!')
      }

      resetForm()
      loadCategories()
    } catch (error) {
      console.error('Error saving category:', error)
      alert('Erro ao salvar categoria: ' + error.message)
    }
  }

  const handleEdit = (category) => {
    setFormData({
      name: category.name,
      slug: category.slug,
      description: category.description || ''
    })
    setEditingCategory(category)
    setShowAddForm(true)
  }

  const handleDelete = async (category) => {
    if (!window.confirm(`Tem certeza que deseja excluir a categoria "${category.name}"?`)) return

    try {
      // Check if category is being used by products
      const products = await db.getProducts({ category: category.slug })
      if (products.length > 0) {
        alert(`Não é possível excluir esta categoria pois ela está sendo usada por ${products.length} produto(s).`)
        return
      }

      const { error } = await db.supabase
        .from('categories')
        .delete()
        .eq('id', category.id)
      
      if (error) throw error
      alert('Categoria excluída com sucesso!')
      loadCategories()
    } catch (error) {
      console.error('Error deleting category:', error)
      alert('Erro ao excluir categoria: ' + error.message)
    }
  }

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando categorias...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/admin" className="btn btn-secondary">
          ← Voltar ao Dashboard
        </Link>
        <h1>Gerenciar Categorias</h1>
        <button 
          className="btn"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={16} />
          Adicionar Categoria
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-content">
            <div className="toolbar">
              <h2>{editingCategory ? 'Editar Categoria' : 'Adicionar Nova Categoria'}</h2>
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
                
                <div>
                  <h3>Informações da Categoria</h3>
                  
                  <div className="form-group">
                    <label htmlFor="name">
                      Nome da Categoria *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Nome que será exibido para os usuários (ex: CPU, Placa de Vídeo)" />
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Ex: Processadores"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="slug">
                      Slug *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Identificador único para URLs (ex: cpu, gpu, motherboard) - será gerado automaticamente" />
                    </label>
                    <input
                      type="text"
                      id="slug"
                      name="slug"
                      value={formData.slug}
                      onChange={handleInputChange}
                      placeholder="Ex: cpu"
                      pattern="[a-z0-9-]+"
                      title="Use apenas letras minúsculas, números e hífens"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="description">
                      Descrição
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Descrição da categoria para ajudar os usuários a entender o que ela contém" />
                    </label>
                    <textarea
                      id="description"
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      placeholder="Descreva o que esta categoria contém..."
                      rows="3"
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

                <div>
                  <h3>Informações Importantes</h3>
                  <div className="alert" style={{ background: '#eff6ff', border: '1px solid #3b82f6', color: '#1e40af' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Categorias Padrão</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>
                      Para o funcionamento correto do sistema, certifique-se de ter estas categorias:
                    </p>
                    <ul style={{ margin: '0.5rem 0', paddingLeft: '1.5rem', fontSize: '0.875rem' }}>
                      <li><strong>cpu</strong> - Processadores</li>
                      <li><strong>motherboard</strong> - Placas-mãe</li>
                      <li><strong>gpu</strong> - Placas de vídeo</li>
                      <li><strong>ram</strong> - Memória RAM</li>
                      <li><strong>storage</strong> - Armazenamento</li>
                      <li><strong>psu</strong> - Fontes de alimentação</li>
                      <li><strong>case</strong> - Gabinetes</li>
                    </ul>
                  </div>

                  <div className="alert" style={{ background: '#fef3c7', border: '1px solid #f59e0b', color: '#92400e' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>⚠️ Atenção</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>
                      Não exclua categorias que estão sendo usadas por produtos. 
                      O slug deve ser único e usar apenas letras minúsculas, números e hífens.
                    </p>
                  </div>
                </div>
              </div>

              <div className="toolbar">
                <button type="submit" className="btn">
                  <Save size={16} />
                  {editingCategory ? 'Atualizar Categoria' : 'Adicionar Categoria'}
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

      {/* Categories List */}
      <div className="card">
        <div className="card-content">
          <h2>Lista de Categorias ({categories.length})</h2>
          
          <div className="card-grid">
            {categories.map(category => (
              <div key={category.id} className="card">
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Tag size={20} style={{ marginRight: '0.5rem', color: '#3b82f6' }} />
                      <h3 style={{ margin: 0 }}>{category.name}</h3>
                    </div>
                    <span style={{
                      background: '#eff6ff',
                      color: '#3b82f6',
                      padding: '0.25rem 0.5rem',
                      borderRadius: '0.25rem',
                      fontSize: '0.75rem',
                      fontWeight: 'bold'
                    }}>
                      {category.slug}
                    </span>
                  </div>
                  
                  {category.description && (
                    <p style={{ color: '#64748b', marginBottom: '1rem' }}>
                      {category.description}
                    </p>
                  )}

                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    <strong>Criada em:</strong> {new Date(category.created_at).toLocaleDateString('pt-BR')}
                  </p>

                  <div className="toolbar">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleEdit(category)}
                    >
                      <Edit size={16} />
                      Editar
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(category)}
                    >
                      <Trash2 size={16} />
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {categories.length === 0 && (
            <div className="text-center">
              <Tag size={64} style={{ margin: '2rem auto', opacity: 0.3 }} />
              <h3>Nenhuma categoria encontrada</h3>
              <p>Adicione sua primeira categoria para começar!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
