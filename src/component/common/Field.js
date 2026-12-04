import React from 'react'

// Labelled form control. `as` can be 'input' (default), 'textarea' or 'select'.
//   <Field label="Email" type="email" value={v.email} onChange={set('email')} required />
export const Field = ({ label, as = 'input', hint, error, className = 'mb-3', children, ...props }) => {
  const id = props.id || `f-${(label || props.name || '').toString().toLowerCase().replace(/\W+/g, '-')}`
  const Tag = as
  const control = as === 'select' ? 'form-select' : 'form-control'
  return (
    <div className={className}>
      {label && <label htmlFor={id} className="form-label small fw-semibold">{label}{props.required && <span className="text-danger"> *</span>}</label>}
      <Tag id={id} className={`${control}${error ? ' is-invalid' : ''}`} {...props}>{children}</Tag>
      {hint && <div className="form-text">{hint}</div>}
      {error && <div className="invalid-feedback">{error}</div>}
    </div>
  )
}

// Small state helper for forms: const { values, set, setAll } = useFormState({...})
export const useFormState = (initial) => {
  const [values, setValues] = React.useState(initial)
  const set = (name) => (e) => {
    const target = e?.target
    const value = target ? (target.type === 'checkbox' ? target.checked : target.value) : e
    setValues((v) => ({ ...v, [name]: value }))
  }
  return { values, set, setValues }
}
