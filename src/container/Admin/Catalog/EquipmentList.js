import React, { useMemo, useState } from 'react'
import { adminApi } from 'api/endpoints'
import useList from 'hooks/useList'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import ConfirmModal from 'component/common/ConfirmModal'
import Modal from 'component/common/Modal'
import { Field, useFormState } from 'component/common/Field'
import { CURRENCIES, EQUIPMENT_CONDITIONS, toOptions } from 'utils/constants'
import { successToast, errorToast } from 'utils/toastMessage'

const EquipmentModal = ({ item, categories, manufacturers, onClose, onSaved }) => {
  const editing = !!item
  const { values, set } = useFormState({
    name: item?.name || '', model: item?.model || '', category: item?.category?._id || '', manufacturer: item?.manufacturer?._id || '',
    type: item?.type || '', condition: item?.condition || 'new', year: item?.year || '', shortDescription: item?.shortDescription || '',
    description: item?.description || '', priceOnRequest: item?.priceOnRequest ?? true, price: item?.price ?? '', currency: item?.currency || 'USD',
    availableForRent: item?.availableForRent || false, isFeatured: item?.isFeatured || false, status: item?.status || 'active'
  })
  const [specs, setSpecs] = useState(item?.specs?.length ? item.specs : [])
  const [keep, setKeep] = useState(item?.images || []) // existing image URLs to keep
  const [newFiles, setNewFiles] = useState([])
  const [busy, setBusy] = useState(false)
  const previews = useMemo(() => newFiles.map((f) => URL.createObjectURL(f)), [newFiles])

  const setSpec = (i, patch) => setSpecs((s) => s.map((x, idx) => (idx === i ? { ...x, ...patch } : x)))

  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const payload = {
        ...values,
        specs: specs.filter((s) => s.label.trim() && String(s.value).trim()).map((s) => ({ label: s.label, value: String(s.value), unit: s.unit || '', highlight: !!s.highlight })),
        images: newFiles
      }
      if (editing) payload.keepImages = keep
      if (editing) await adminApi.equipment.update(item._id, payload)
      else await adminApi.equipment.create(payload)
      successToast(editing ? 'Equipment updated' : 'Equipment added')
      onSaved(); onClose()
    } catch (err) { errorToast(err); setBusy(false) }
  }

  return (
    <Modal size="xl" title={editing ? `Edit ${item.name}` : 'Add equipment'} onClose={onClose} busy={busy}
      footer={<><button type="button" className="btn btn-light" onClick={onClose} disabled={busy}>Cancel</button><button form="eq-form" className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button></>}>
      <form id="eq-form" onSubmit={submit}>
        <div className="row">
          <Field className="col-md-6 mb-3" label="Name" value={values.name} onChange={set('name')} required />
          <Field className="col-md-3 mb-3" label="Model" value={values.model} onChange={set('model')} />
          <Field className="col-md-3 mb-3" label="Type" placeholder="e.g. All Terrain Crane" value={values.type} onChange={set('type')} />
          <Field className="col-md-4 mb-3" as="select" label="Category" value={values.category} onChange={set('category')} required>
            <option value="">Select...</option>
            {categories.map((c) => <option key={c._id} value={c._id}>{c.name}</option>)}
          </Field>
          <Field className="col-md-4 mb-3" as="select" label="Manufacturer" value={values.manufacturer} onChange={set('manufacturer')}>
            <option value="">None</option>
            {manufacturers.map((m) => <option key={m._id} value={m._id}>{m.name}</option>)}
          </Field>
          <Field className="col-md-2 mb-3" as="select" label="Condition" value={values.condition} onChange={set('condition')}>{toOptions(EQUIPMENT_CONDITIONS).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</Field>
          <Field className="col-md-2 mb-3" label="Year" type="number" min="1900" max="2100" value={values.year} onChange={set('year')} />
        </div>
        <Field label="Short description" value={values.shortDescription} onChange={set('shortDescription')} maxLength={300} />
        <Field as="textarea" rows="4" label="Description" value={values.description} onChange={set('description')} />

        <div className="d-flex justify-content-between align-items-center mb-2">
          <span className="form-label small fw-semibold mb-0">Specifications <small className="text-muted fw-normal">(tick "Card" to show on listing cards)</small></span>
          <button type="button" className="btn btn-sm btn-outline-primary" onClick={() => setSpecs((s) => [...s, { label: '', value: '', unit: '', highlight: false }])}>+ Add spec</button>
        </div>
        {specs.map((s, i) => (
          <div key={i} className="row g-2 mb-2 align-items-center">
            <div className="col-5 col-md-4"><input className="form-control" placeholder="Label (e.g. Max Lifting Capacity)" value={s.label} onChange={(e) => setSpec(i, { label: e.target.value })} aria-label="Spec label" /></div>
            <div className="col-4 col-md-3"><input className="form-control" placeholder="Value" value={s.value} onChange={(e) => setSpec(i, { value: e.target.value })} aria-label="Spec value" /></div>
            <div className="col-3 col-md-2"><input className="form-control" placeholder="Unit" value={s.unit || ''} onChange={(e) => setSpec(i, { unit: e.target.value })} aria-label="Spec unit" /></div>
            <div className="col-6 col-md-2"><label className="form-check mb-0"><input type="checkbox" className="form-check-input" checked={!!s.highlight} onChange={(e) => setSpec(i, { highlight: e.target.checked })} /><span className="form-check-label">Card</span></label></div>
            <div className="col-6 col-md-1 text-end"><button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setSpecs((x) => x.filter((_, idx) => idx !== i))} aria-label="Remove spec">&times;</button></div>
          </div>
        ))}

        <hr />
        <div className="form-label small fw-semibold">Images</div>
        <div className="d-flex flex-wrap gap-2 mb-2">
          {keep.map((url) => (
            <div key={url} className="position-relative">
              <img className="thumb thumb-lg" src={url} alt="" />
              <button type="button" className="btn btn-sm btn-danger position-absolute top-0 end-0 py-0 px-1" onClick={() => setKeep((k) => k.filter((u) => u !== url))} aria-label="Remove image">&times;</button>
            </div>
          ))}
          {previews.map((url, i) => (
            <div key={url} className="position-relative">
              <img className="thumb thumb-lg" src={url} alt="" />
              <button type="button" className="btn btn-sm btn-danger position-absolute top-0 end-0 py-0 px-1" onClick={() => setNewFiles((f) => f.filter((_, idx) => idx !== i))} aria-label="Remove image">&times;</button>
            </div>
          ))}
        </div>
        <input type="file" className="form-control mb-1" multiple accept="image/png,image/jpeg,image/webp" aria-label="Add images"
          onChange={(e) => { setNewFiles((f) => [...f, ...Array.from(e.target.files)].slice(0, 10)); e.target.value = '' }} />
        <div className="form-text mb-3">Up to 10 images, JPG, PNG or WEBP, 5 MB each. The first image is the main one.</div>

        <hr />
        <div className="row align-items-end">
          <div className="col-md-3 mb-3"><label className="form-check"><input type="checkbox" className="form-check-input" checked={values.priceOnRequest} onChange={set('priceOnRequest')} /><span className="form-check-label">Price on request</span></label></div>
          {!values.priceOnRequest && <>
            <Field className="col-md-3 mb-3" label="Indicative price" type="number" min="0" step="0.01" value={values.price} onChange={set('price')} />
            <Field className="col-md-2 mb-3" as="select" label="Currency" value={values.currency} onChange={set('currency')}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</Field>
          </>}
          <Field className="col-md-2 mb-3" as="select" label="Status" value={values.status} onChange={set('status')}><option value="active">Active</option><option value="inactive">Inactive</option></Field>
        </div>
        <div className="d-flex gap-4">
          <label className="form-check"><input type="checkbox" className="form-check-input" checked={values.isFeatured} onChange={set('isFeatured')} /><span className="form-check-label">Featured</span></label>
          <label className="form-check"><input type="checkbox" className="form-check-input" checked={values.availableForRent} onChange={set('availableForRent')} /><span className="form-check-label">Available for rent</span></label>
        </div>
      </form>
    </Modal>
  )
}

const EquipmentList = () => {
  const list = useList(adminApi.equipment.list, { keyword: '', status: '', category: '' })
  const { data: categories } = useAsync(() => adminApi.categories.options(), [])
  const { data: manufacturers } = useAsync(() => adminApi.manufacturers.options(), [])
  const [form, setForm] = useState(null)
  const [confirm, setConfirm] = useState(null)

  const columns = [
    { key: 'image', header: '', render: (e) => (e.images?.[0] ? <img className="thumb" src={e.images[0]} alt="" /> : <div className="thumb" />) },
    { key: 'name', header: 'Equipment', render: (e) => <><div className="fw-semibold text-dark">{e.name}</div><small className="text-muted">{[e.model, e.type].filter(Boolean).join(' - ')}</small></> },
    { key: 'category', header: 'Category', render: (e) => e.category?.name || '-' },
    { key: 'manufacturer', header: 'Manufacturer', render: (e) => e.manufacturer?.name || '-' },
    { key: 'condition', header: 'Condition', render: (e) => <span className="text-capitalize">{e.condition}</span> },
    { key: 'isFeatured', header: 'Featured', render: (e) => (e.isFeatured ? 'Yes' : '-') },
    { key: 'status', header: 'Status', render: (e) => <StatusBadge value={e.status} /> },
    { key: 'actions', header: '', className: 'text-end text-nowrap', render: (e) => (<><button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setForm(e)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => setConfirm(e)}>Delete</button></>) }
  ]

  return (
    <>
      <PageHeader title="Equipment" subtitle="Machines shown on the website and used in quotes." actions={<button className="btn btn-primary" onClick={() => setForm('new')}>+ Add equipment</button>} />
      <FilterBar placeholder="Search name, model, type..." values={list.params} onChange={list.setFilter}
        filters={[
          { name: 'category', label: 'All categories', options: (categories || []).map((c) => ({ value: c._id, label: c.name })) },
          { name: 'status', label: 'All statuses', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] }
        ]} />
      <DataTable columns={columns} list={list} empty="No equipment yet." />
      {form && <EquipmentModal item={form === 'new' ? null : form} categories={categories || []} manufacturers={manufacturers || []} onClose={() => setForm(null)} onSaved={list.reload} />}
      {confirm && (
        <ConfirmModal title="Delete equipment?" message={`Delete "${confirm.name}" and its images?`} confirmLabel="Delete" danger onClose={() => setConfirm(null)}
          onConfirm={async () => { try { await adminApi.equipment.remove(confirm._id); successToast('Equipment deleted'); list.reload() } catch (e) { errorToast(e); throw e } }} />
      )}
    </>
  )
}

export default EquipmentList
