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
import { successToast, errorToast } from 'utils/toastMessage'

const ManufacturerModal = ({ manufacturer, onClose, onSaved }) => {
  const editing = !!manufacturer
  const { values, set } = useFormState({
    name: manufacturer?.name || '', country: manufacturer?.country || '', website: manufacturer?.website || '',
    description: manufacturer?.description || '', isTopBrand: manufacturer?.isTopBrand || false, status: manufacturer?.status || 'active', logo: null
  })
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const payload = { ...values }
      if (!payload.logo) delete payload.logo
      if (editing) await adminApi.manufacturers.update(manufacturer._id, payload)
      else await adminApi.manufacturers.create(payload)
      successToast(editing ? 'Manufacturer updated' : 'Manufacturer created')
      onSaved(); onClose()
    } catch (err) { errorToast(err); setBusy(false) }
  }
  return (
    <Modal title={editing ? 'Edit manufacturer' : 'Add manufacturer'} onClose={onClose} busy={busy}
      footer={<><button type="button" className="btn btn-light" onClick={onClose} disabled={busy}>Cancel</button><button form="mfr-form" className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button></>}>
      <form id="mfr-form" onSubmit={submit}>
        <div className="row">
          <Field className="col-sm-6 mb-3" label="Name" value={values.name} onChange={set('name')} required />
          <Field className="col-sm-6 mb-3" label="Country" value={values.country} onChange={set('country')} />
        </div>
        <Field label="Website" type="url" placeholder="https://" value={values.website} onChange={set('website')} />
        <Field as="textarea" rows="3" label="Description" value={values.description} onChange={set('description')} />
        <Field label="Logo" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => set('logo')(e.target.files[0] || null)} />
        {manufacturer?.logo && !values.logo && <img className="thumb thumb-lg mb-3" src={manufacturer.logo} alt="" />}
        <div className="row">
          <Field className="col-sm-6 mb-3" as="select" label="Status" value={values.status} onChange={set('status')}><option value="active">Active</option><option value="inactive">Inactive</option></Field>
          <div className="col-sm-6 d-flex align-items-center"><label className="form-check"><input type="checkbox" className="form-check-input" checked={values.isTopBrand} onChange={set('isTopBrand')} /><span className="form-check-label">Top brand</span></label></div>
        </div>
      </form>
    </Modal>
  )
}

const ManufacturerList = () => {
  const list = useList(adminApi.manufacturers.list, { keyword: '', status: '' })
  const [form, setForm] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const columns = [
    { key: 'logo', header: '', render: (m) => (m.logo ? <img className="thumb" src={m.logo} alt="" style={{ objectFit: 'contain' }} /> : <div className="thumb" />) },
    { key: 'name', header: 'Name', render: (m) => <strong className="text-dark">{m.name}</strong> },
    { key: 'country', header: 'Country', render: (m) => m.country || '-' },
    { key: 'isTopBrand', header: 'Top brand', render: (m) => (m.isTopBrand ? 'Yes' : '-') },
    { key: 'status', header: 'Status', render: (m) => <StatusBadge value={m.status} /> },
    { key: 'actions', header: '', className: 'text-end text-nowrap', render: (m) => (<><button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setForm(m)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => setConfirm(m)}>Delete</button></>) }
  ]
  return (
    <>
      <PageHeader title="Manufacturers" subtitle="Brands that make the equipment you list." actions={<button className="btn btn-primary" onClick={() => setForm('new')}>+ Add manufacturer</button>} />
      <FilterBar placeholder="Search manufacturers..." values={list.params} onChange={list.setFilter} filters={[{ name: 'status', label: 'All statuses', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] }]} />
      <DataTable columns={columns} list={list} empty="No manufacturers yet." />
      {form && <ManufacturerModal manufacturer={form === 'new' ? null : form} onClose={() => setForm(null)} onSaved={list.reload} />}
      {confirm && (
        <ConfirmModal title="Delete manufacturer?" message={`Delete "${confirm.name}"? Manufacturers that still have equipment cannot be deleted.`} confirmLabel="Delete" danger onClose={() => setConfirm(null)}
          onConfirm={async () => { try { await adminApi.manufacturers.remove(confirm._id); successToast('Manufacturer deleted'); list.reload() } catch (e) { errorToast(e); throw e } }} />
      )}
    </>
  )
}

export default ManufacturerList
