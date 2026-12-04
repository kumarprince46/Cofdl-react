import React, { useState } from 'react'
import { adminApi } from 'api/endpoints'
import useList from 'hooks/useList'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import ConfirmModal from 'component/common/ConfirmModal'
import Modal from 'component/common/Modal'
import { Field, useFormState } from 'component/common/Field'
import { PERMISSIONS } from 'utils/constants'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDate, fullName } from 'utils/format'

const StaffFormModal = ({ staff, onClose, onSaved }) => {
  const editing = !!staff
  const { values, set, setValues } = useFormState({
    firstName: staff?.firstName || '',
    lastName: staff?.lastName || '',
    email: staff?.email || '',
    phone: staff?.phone || '',
    designation: staff?.designation || '',
    password: '',
    permissions: staff?.permissions || ['enquiries']
  })
  const [busy, setBusy] = useState(false)

  const togglePermission = (p) =>
    setValues((v) => ({ ...v, permissions: v.permissions.includes(p) ? v.permissions.filter((x) => x !== p) : [...v.permissions, p] }))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      if (editing) {
        const { email, password, ...rest } = values
        await adminApi.staff.update(staff._id, password ? { ...rest, password } : rest)
        successToast('Staff member updated')
      } else {
        await adminApi.staff.create(values)
        successToast('Staff member created')
      }
      onSaved()
      onClose()
    } catch (err) {
      errorToast(err)
      setBusy(false)
    }
  }

  return (
    <Modal
      title={editing ? `Edit ${fullName(staff)}` : 'Add staff member'}
      onClose={onClose}
      busy={busy}
      footer={<>
        <button type="button" className="btn btn-light" onClick={onClose} disabled={busy}>Cancel</button>
        <button form="staff-form" className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button>
      </>}
    >
      <form id="staff-form" onSubmit={submit}>
        <div className="row">
          <Field className="col-sm-6 mb-3" label="First name" value={values.firstName} onChange={set('firstName')} required />
          <Field className="col-sm-6 mb-3" label="Last name" value={values.lastName} onChange={set('lastName')} required />
          <Field className="col-sm-6 mb-3" label="Email" type="email" value={values.email} onChange={set('email')} required disabled={editing} />
          <Field className="col-sm-6 mb-3" label="Phone" value={values.phone} onChange={set('phone')} />
          <Field className="col-sm-6 mb-3" label="Designation" placeholder="e.g. Sales Executive" value={values.designation} onChange={set('designation')} />
          <Field
            className="col-sm-6 mb-3"
            label={editing ? 'New password' : 'Password'}
            type="password"
            autoComplete="new-password"
            value={values.password}
            onChange={set('password')}
            required={!editing}
            hint={editing ? 'Leave blank to keep the current password.' : 'At least 8 characters, with a letter and a number.'}
          />
        </div>
        <div className="form-label small fw-semibold">What can this person access?</div>
        <div className="perm-grid">
          {PERMISSIONS.map((p) => (
            <label key={p.value} className="form-check">
              <input type="checkbox" className="form-check-input" checked={values.permissions.includes(p.value)} onChange={() => togglePermission(p.value)} />
              <span className="form-check-label"><strong>{p.label}</strong> <small className="text-muted">- {p.hint}</small></span>
            </label>
          ))}
        </div>
      </form>
    </Modal>
  )
}

const StaffList = () => {
  const list = useList(adminApi.staff.list, { keyword: '', status: '' })
  const [form, setForm] = useState(null) // null | 'new' | staff
  const [confirm, setConfirm] = useState(null)

  const toggleStatus = async (s) => {
    try {
      await adminApi.staff.setStatus(s._id, s.status === 'active' ? 'inactive' : 'active')
      successToast(s.status === 'active' ? 'Account deactivated. They are signed out.' : 'Account activated')
      list.reload()
    } catch (err) { errorToast(err) }
  }

  const columns = [
    { key: 'name', header: 'Name', render: (s) => <><div className="fw-semibold text-dark">{fullName(s)}</div><small className="text-muted">{s.designation || '-'}</small></> },
    { key: 'email', header: 'Email' },
    { key: 'permissions', header: 'Access', render: (s) => s.permissions.length ? s.permissions.map((p) => <span key={p} className="badge text-bg-light border me-1">{p}</span>) : <span className="text-muted">None</span> },
    { key: 'status', header: 'Status', render: (s) => <StatusBadge value={s.status} /> },
    { key: 'lastLoginAt', header: 'Last login', render: (s) => formatDate(s.lastLoginAt) },
    {
      key: 'actions', header: '', className: 'text-end text-nowrap', render: (s) => (
        <>
          <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setForm(s)}>Edit</button>
          <button className="btn btn-sm btn-outline-secondary me-1" onClick={() => toggleStatus(s)}>{s.status === 'active' ? 'Deactivate' : 'Activate'}</button>
          <button className="btn btn-sm btn-outline-danger" onClick={() => setConfirm(s)}>Delete</button>
        </>
      )
    }
  ]

  return (
    <>
      <PageHeader
        title="Staff & roles"
        subtitle="Create support accounts and choose which modules each person can use."
        actions={<button className="btn btn-primary" onClick={() => setForm('new')}>+ Add staff member</button>}
      />
      <FilterBar placeholder="Search name, email, designation..." values={list.params} onChange={list.setFilter}
        filters={[{ name: 'status', label: 'All statuses', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] }]} />
      <DataTable columns={columns} list={list} empty="No staff yet. Add your first support team member." />

      {form && <StaffFormModal staff={form === 'new' ? null : form} onClose={() => setForm(null)} onSaved={list.reload} />}
      {confirm && (
        <ConfirmModal
          title="Delete staff member?"
          message={`${fullName(confirm)} will lose access. Enquiries assigned to them go back to the unassigned queue.`}
          confirmLabel="Delete"
          danger
          onClose={() => setConfirm(null)}
          onConfirm={async () => {
            try { await adminApi.staff.remove(confirm._id); successToast('Staff member deleted'); list.reload() }
            catch (err) { errorToast(err); throw err }
          }}
        />
      )}
    </>
  )
}

export default StaffList
