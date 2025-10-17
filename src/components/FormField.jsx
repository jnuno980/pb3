import { Info, AlertCircle } from 'lucide-react'

export default function FormField({ 
  label, 
  help, 
  error, 
  required = false,
  children,
  className = ""
}) {
  return (
    <div className={`form-group ${className}`}>
      <label>
        {label}
        {required && <span style={{ color: '#ef4444', marginLeft: '0.25rem' }}>*</span>}
        {help && (
          <Info 
            size={14} 
            style={{ marginLeft: '0.5rem', cursor: 'help' }} 
            title={help}
          />
        )}
      </label>
      
      {children}
      
      {error && (
        <div style={{ 
          display: 'flex', 
          alignItems: 'center', 
          color: '#ef4444', 
          fontSize: '0.875rem',
          marginTop: '0.25rem'
        }}>
          <AlertCircle size={14} style={{ marginRight: '0.25rem' }} />
          {error}
        </div>
      )}
    </div>
  )
}
