import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import useList from 'hooks/useList'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import Modal from 'component/common/Modal'
import { Field, useFormState } from 'component/common/Field'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDate } from 'utils/format'

const CustomerFormModal = ({ onClose, onSaved }) => {
  const { values, set } = useFormState({ name: '', email: '', phone: '', company: '', country: '', city: '', address: '', sendInvite: true })
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      await adminApi.customers.create(values)
      successToast('Customer created')
      onSaved()
      onClose()
    } catch (err) { errorToast(err); setBusy(false) }
  }
  return (
    <Modal title="Add customer" onClose={onClose} busy={busy}
      footer={<><button type="button" className="btn btn-light" onClick={onClose} disabled={busy}>Cancel</button><button form="cust-form" className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button></>}>
      <form id="cust-form" onSubmit={submit}>
        <div className="row">
          <Field className="col-sm-6 mb-3" label="Name" value={values.name} onChange={set('name')} required />
          <Field className="col-sm-6 mb-3" label="Email" type="email" value={values.email} onChange={set('email')} required />
          <Field className="col-sm-6 mb-3" label="Phone" value={values.phone} onChange={set('phone')} />
          <Field className="col-sm-6 mb-3" label="Company" value={values.company} onChange={set('company')} />
          <Field className="col-sm-6 mb-3" label="Country" value={values.country} onChange={set('country')} />
          <Field className="col-sm-6 mb-3" label="City" value={values.city} onChange={set('city')} />
        </div>
        <Field label="Address" value={values.address} onChange={set('address')} />
        <label className="form-check">
          <input type="checkbox" className="form-check-input" checked={values.sendInvite} onChange={set('sendInvite')} />
          <span className="form-check-label">Email them a link to set their password</span>
        </label>
      </form>
    </Modal>
  )
}

const CustomerList = () => {
  const list = useList(adminApi.customers.list, { keyword: '', status: '' })
  const navigate = useNavigate()
  const [adding, setAdding] = useState(false)

  const columns = [
    { key: 'name', header: 'Customer', render: (c) => <><div className="fw-semibold text-dark">{c.name}</div><small className="text-muted">{c.company || '-'}</small></> },
    { key: 'email', header: 'Email' },
    { key: 'phone', header: 'Phone', render: (c) => c.phone || '-' },
    { key: 'country', header: 'Country', render: (c) => c.country || '-' },
    { key: 'isPasswordSet', header: 'Portal', render: (c) => (c.isPasswordSet ? 'Registered' : <span className="text-muted">Invite pending</span>) },
    { key: 'status', header: 'Status', render: (c) => <StatusBadge value={c.status} /> },
    { key: 'createdAt', header: 'Joined', render: (c) => formatDate(c.createdAt) }
  ]

  return (
    <>
      <PageHeader title="Customers" subtitle="Accounts are created automatically when someone sends a quote request." actions={<button className="btn btn-primary" onClick={() => setAdding(true)}>+ Add customer</button>} />
      <FilterBar placeholder="Search name, email, company..." values={list.params} onChange={list.setFilter}
        filters={[{ name: 'status', label: 'All statuses', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] }]} />
      <DataTable columns={columns} list={list} onRowClick={(c) => navigate(`/admin/customers/${c._id}`)} empty="No customers yet." />
      {adding && <CustomerFormModal onClose={() => setAdding(false)} onSaved={list.reload} />}
    </>
  )
}

export default CustomerList
