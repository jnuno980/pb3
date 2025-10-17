import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { 
  Plus, 
  Edit, 
  Trash2, 
  Settings, 
  Info,
  Save,
  X,
  CheckCircle,
  XCircle
} from 'lucide-react'
import { db } from '../../lib/supabase'

export default function CompatibilityAdmin() {
  const [compatibilityRules, setCompatibilityRules] = useState([])
  const [loading, setLoading] = useState(true)
  const [editingRule, setEditingRule] = useState(null)
  const [showAddForm, setShowAddForm] = useState(false)
  const [formData, setFormData] = useState({
    type_a: '',
    value_a: '',
    type_b: '',
    value_b: '',
    is_compatible: true
  })

  // Common compatibility types
  const compatibilityTypes = [
    { value: 'cpu_socket', label: 'CPU Socket' },
    { value: 'mobo_socket', label: 'Motherboard Socket' },
    { value: 'ram_type', label: 'RAM Type' },
    { value: 'psu_watt', label: 'PSU Wattage' },
    { value: 'case_size', label: 'Case Size' },
    { value: 'gpu_length', label: 'GPU Length' },
    { value: 'storage_interface', label: 'Storage Interface' }
  ]

  // Common values for each type
  const typeValues = {
    cpu_socket: ['AM4', 'AM5', 'LGA1700', 'LGA1200', 'LGA1151'],
    mobo_socket: ['AM4', 'AM5', 'LGA1700', 'LGA1200', 'LGA1151'],
    ram_type: ['DDR4', 'DDR5'],
    psu_watt: ['400W', '500W', '600W', '650W', '750W', '850W', '1000W', '1200W'],
    case_size: ['Mini-ITX', 'Micro-ATX', 'ATX', 'E-ATX'],
    gpu_length: ['< 250mm', '250-300mm', '300-350mm', '> 350mm'],
    storage_interface: ['SATA', 'NVMe', 'M.2']
  }

  useEffect(() => {
    loadCompatibilityRules()
  }, [])

  const loadCompatibilityRules = async () => {
    setLoading(true)
    try {
      const { data, error } = await db.supabase
        .from('compatibility')
        .select('*')
        .order('created_at', { ascending: false })
      
      if (error) throw error
      setCompatibilityRules(data || [])
    } catch (error) {
      console.error('Error loading compatibility rules:', error)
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
      type_a: '',
      value_a: '',
      type_b: '',
      value_b: '',
      is_compatible: true
    })
    setEditingRule(null)
    setShowAddForm(false)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    
    try {
      // Validate required fields
      if (!formData.type_a || !formData.value_a || !formData.type_b || !formData.value_b) {
        alert('Por favor, preencha todos os campos obrigatórios.')
        return
      }

      // Check if rule already exists
      const existingRule = compatibilityRules.find(rule => 
        rule.type_a === formData.type_a &&
        rule.value_a === formData.value_a &&
        rule.type_b === formData.type_b &&
        rule.value_b === formData.value_b &&
        rule.id !== editingRule?.id
      )

      if (existingRule) {
        alert('Já existe uma regra de compatibilidade para esta combinação.')
        return
      }

      if (editingRule) {
        // Update existing rule
        const { error } = await db.supabase
          .from('compatibility')
          .update(formData)
          .eq('id', editingRule.id)
        
        if (error) throw error
        alert('Regra de compatibilidade atualizada com sucesso!')
      } else {
        // Add new rule
        const { error } = await db.supabase
          .from('compatibility')
          .insert([formData])
        
        if (error) throw error
        alert('Regra de compatibilidade adicionada com sucesso!')
      }

      resetForm()
      loadCompatibilityRules()
    } catch (error) {
      console.error('Error saving compatibility rule:', error)
      alert('Erro ao salvar regra de compatibilidade: ' + error.message)
    }
  }

  const handleEdit = (rule) => {
    setFormData({
      type_a: rule.type_a,
      value_a: rule.value_a,
      type_b: rule.type_b,
      value_b: rule.value_b,
      is_compatible: rule.is_compatible
    })
    setEditingRule(rule)
    setShowAddForm(true)
  }

  const handleDelete = async (rule) => {
    if (!window.confirm(`Tem certeza que deseja excluir esta regra de compatibilidade?`)) return

    try {
      const { error } = await db.supabase
        .from('compatibility')
        .delete()
        .eq('id', rule.id)
      
      if (error) throw error
      alert('Regra de compatibilidade excluída com sucesso!')
      loadCompatibilityRules()
    } catch (error) {
      console.error('Error deleting compatibility rule:', error)
      alert('Erro ao excluir regra de compatibilidade: ' + error.message)
    }
  }

  const getTypeLabel = (type) => {
    return compatibilityTypes.find(t => t.value === type)?.label || type
  }

  if (loading) {
    return (
      <div className="loading">
        <p>Carregando regras de compatibilidade...</p>
      </div>
    )
  }

  return (
    <div>
      <div className="toolbar">
        <Link to="/admin" className="btn btn-secondary">
          ← Voltar ao Dashboard
        </Link>
        <h1>Gerenciar Compatibilidade</h1>
        <button 
          className="btn"
          onClick={() => setShowAddForm(true)}
        >
          <Plus size={16} />
          Adicionar Regra
        </button>
      </div>

      {/* Add/Edit Form */}
      {showAddForm && (
        <div className="card" style={{ marginBottom: '2rem' }}>
          <div className="card-content">
            <div className="toolbar">
              <h2>{editingRule ? 'Editar Regra de Compatibilidade' : 'Adicionar Nova Regra de Compatibilidade'}</h2>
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
                  <h3>Configuração da Regra</h3>
                  
                  <div className="form-group">
                    <label htmlFor="type_a">
                      Tipo A *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Primeiro tipo de especificação (ex: cpu_socket)" />
                    </label>
                    <select
                      id="type_a"
                      name="type_a"
                      value={formData.type_a}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Selecione um tipo</option>
                      {compatibilityTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="value_a">
                      Valor A *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Valor específico do tipo A (ex: AM4, DDR4)" />
                    </label>
                    <select
                      id="value_a"
                      name="value_a"
                      value={formData.value_a}
                      onChange={handleInputChange}
                      required
                      disabled={!formData.type_a}
                    >
                      <option value="">Selecione um valor</option>
                      {formData.type_a && typeValues[formData.type_a]?.map(value => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="type_b">
                      Tipo B *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Segundo tipo de especificação (ex: mobo_socket)" />
                    </label>
                    <select
                      id="type_b"
                      name="type_b"
                      value={formData.type_b}
                      onChange={handleInputChange}
                      required
                    >
                      <option value="">Selecione um tipo</option>
                      {compatibilityTypes.map(type => (
                        <option key={type.value} value={type.value}>
                          {type.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label htmlFor="value_b">
                      Valor B *
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Valor específico do tipo B (ex: AM4, DDR4)" />
                    </label>
                    <select
                      id="value_b"
                      name="value_b"
                      value={formData.value_b}
                      onChange={handleInputChange}
                      required
                      disabled={!formData.type_b}
                    >
                      <option value="">Selecione um valor</option>
                      {formData.type_b && typeValues[formData.type_b]?.map(value => (
                        <option key={value} value={value}>
                          {value}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="form-group">
                    <label style={{ display: 'flex', alignItems: 'center' }}>
                      <input
                        type="checkbox"
                        name="is_compatible"
                        checked={formData.is_compatible}
                        onChange={handleInputChange}
                        style={{ marginRight: '0.5rem' }}
                      />
                      Compatível
                      <Info size={14} style={{ marginLeft: '0.5rem' }} title="Marque se estes valores são compatíveis entre si" />
                    </label>
                  </div>
                </div>

                <div>
                  <h3>Exemplos de Regras</h3>
                  <div className="alert" style={{ background: '#eff6ff', border: '1px solid #3b82f6', color: '#1e40af' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>Regras Comuns:</h4>
                    <ul style={{ margin: 0, paddingLeft: '1.5rem', fontSize: '0.875rem' }}>
                      <li><strong>CPU Socket:</strong> AM4 CPU ↔ AM4 Motherboard ✅</li>
                      <li><strong>CPU Socket:</strong> AM4 CPU ↔ LGA1700 Motherboard ❌</li>
                      <li><strong>RAM Type:</strong> DDR4 RAM ↔ DDR4 Motherboard ✅</li>
                      <li><strong>PSU Wattage:</strong> 650W PSU ↔ Build 400W ✅</li>
                    </ul>
                  </div>

                  <div className="alert" style={{ background: '#fef3c7', border: '1px solid #f59e0b', color: '#92400e' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>💡 Dica:</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>
                      Use regras de compatibilidade para evitar que os usuários escolham componentes incompatíveis no builder de PC.
                    </p>
                  </div>

                  <div className="alert" style={{ background: '#fee2e2', border: '1px solid #ef4444', color: '#991b1b' }}>
                    <h4 style={{ margin: '0 0 0.5rem 0' }}>⚠️ Atenção:</h4>
                    <p style={{ margin: 0, fontSize: '0.875rem' }}>
                      Regras de incompatibilidade (is_compatible = false) são mais importantes para evitar erros de montagem.
                    </p>
                  </div>
                </div>
              </div>

              <div className="toolbar">
                <button type="submit" className="btn">
                  <Save size={16} />
                  {editingRule ? 'Atualizar Regra' : 'Adicionar Regra'}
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

      {/* Compatibility Rules List */}
      <div className="card">
        <div className="card-content">
          <h2>Regras de Compatibilidade ({compatibilityRules.length})</h2>
          
          <div className="card-grid">
            {compatibilityRules.map(rule => (
              <div key={rule.id} className="card">
                <div className="card-content">
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      <Settings size={20} style={{ marginRight: '0.5rem', color: '#3b82f6' }} />
                      <h3 style={{ margin: 0 }}>
                        {getTypeLabel(rule.type_a)} ↔ {getTypeLabel(rule.type_b)}
                      </h3>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center' }}>
                      {rule.is_compatible ? (
                        <CheckCircle size={20} color="#10b981" />
                      ) : (
                        <XCircle size={20} color="#ef4444" />
                      )}
                    </div>
                  </div>
                  
                  <div style={{ marginBottom: '1rem' }}>
                    <p style={{ margin: '0.5rem 0', fontSize: '1.125rem', fontWeight: 'bold' }}>
                      {rule.value_a} ↔ {rule.value_b}
                    </p>
                    <p style={{ margin: 0, color: rule.is_compatible ? '#10b981' : '#ef4444', fontWeight: 'bold' }}>
                      {rule.is_compatible ? '✅ COMPATÍVEL' : '❌ INCOMPATÍVEL'}
                    </p>
                  </div>

                  <p style={{ color: '#64748b', fontSize: '0.875rem', marginBottom: '1rem' }}>
                    <strong>Criada em:</strong> {new Date(rule.created_at).toLocaleDateString('pt-BR')}
                  </p>

                  <div className="toolbar">
                    <button 
                      className="btn btn-secondary"
                      onClick={() => handleEdit(rule)}
                    >
                      <Edit size={16} />
                      Editar
                    </button>
                    <button 
                      className="btn btn-danger"
                      onClick={() => handleDelete(rule)}
                    >
                      <Trash2 size={16} />
                      Excluir
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {compatibilityRules.length === 0 && (
            <div className="text-center">
              <Settings size={64} style={{ margin: '2rem auto', opacity: 0.3 }} />
              <h3>Nenhuma regra de compatibilidade encontrada</h3>
              <p>Adicione regras para melhorar a experiência do usuário no builder de PC!</p>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
