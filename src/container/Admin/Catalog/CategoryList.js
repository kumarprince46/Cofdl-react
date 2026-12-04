import React, { useState } from 'react'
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
import { successToast, errorToast } from 'utils/toastMessage'

const CategoryModal = ({ category, parents, onClose, onSaved }) => {
  const editing = !!category
  const { values, set } = useFormState({
    name: category?.name || '', description: category?.description || '', parent: category?.parent?._id || '',
    sortOrder: category?.sortOrder ?? 0, showInMenu: category?.showInMenu ?? true, status: category?.status || 'active', image: null
  })
  const [busy, setBusy] = useState(false)
  const submit = async (e) => {
    e.preventDefault()
    setBusy(true)
    try {
      const payload = { ...values, sortOrder: Number(values.sortOrder) || 0 }
      if (!payload.image) delete payload.image
      if (editing) await adminApi.categories.update(category._id, payload)
      else await adminApi.categories.create(payload)
      successToast(editing ? 'Category updated' : 'Category created')
      onSaved(); onClose()
    } catch (err) { errorToast(err); setBusy(false) }
  }
  return (
    <Modal title={editing ? 'Edit category' : 'Add category'} onClose={onClose} busy={busy}
      footer={<><button type="button" className="btn btn-light" onClick={onClose} disabled={busy}>Cancel</button><button form="cat-form" className="btn btn-primary" disabled={busy}>{busy ? 'Saving...' : 'Save'}</button></>}>
      <form id="cat-form" onSubmit={submit}>
        <Field label="Name" value={values.name} onChange={set('name')} required />
        <Field as="textarea" rows="2" label="Description" value={values.description} onChange={set('description')} />
        <div className="row">
          <Field className="col-sm-6 mb-3" as="select" label="Parent category" value={values.parent} onChange={set('parent')}>
            <option value="">None (top level)</option>
            {parents.filter((p) => p._id !== category?._id).map((p) => <option key={p._id} value={p._id}>{p.name}</option>)}
          </Field>
          <Field className="col-sm-3 mb-3" label="Sort order" type="number" value={values.sortOrder} onChange={set('sortOrder')} />
          <Field className="col-sm-3 mb-3" as="select" label="Status" value={values.status} onChange={set('status')}><option value="active">Active</option><option value="inactive">Inactive</option></Field>
        </div>
        <Field label="Image" type="file" accept="image/png,image/jpeg,image/webp" onChange={(e) => set('image')(e.target.files[0] || null)} hint="JPG, PNG or WEBP, up to 5 MB." />
        {category?.image && !values.image && <img className="thumb thumb-lg mb-3" src={category.image} alt="" />}
        <label className="form-check"><input type="checkbox" className="form-check-input" checked={values.showInMenu} onChange={set('showInMenu')} /><span className="form-check-label">Show on the website</span></label>
      </form>
    </Modal>
  )
}

const CategoryList = () => {
  const list = useList(adminApi.categories.list, { keyword: '', status: '' })
  const { data: all, reload: reloadAll } = useAsync(() => adminApi.categories.options(), [])
  const [form, setForm] = useState(null)
  const [confirm, setConfirm] = useState(null)
  const refresh = () => { list.reload(); reloadAll() }

  const columns = [
    { key: 'image', header: '', render: (c) => (c.image ? <img className="thumb" src={c.image} alt="" /> : <div className="thumb" />) },
    { key: 'name', header: 'Name', render: (c) => <strong className="text-dark">{c.name}</strong> },
    { key: 'parent', header: 'Parent', render: (c) => c.parent?.name || <span className="text-muted">Top level</span> },
    { key: 'sortOrder', header: 'Order' },
    { key: 'showInMenu', header: 'On website', render: (c) => (c.showInMenu ? 'Yes' : 'No') },
    { key: 'status', header: 'Status', render: (c) => <StatusBadge value={c.status} /> },
    { key: 'actions', header: '', className: 'text-end text-nowrap', render: (c) => (<><button className="btn btn-sm btn-outline-secondary me-1" onClick={() => setForm(c)}>Edit</button><button className="btn btn-sm btn-outline-danger" onClick={() => setConfirm(c)}>Delete</button></>) }
  ]

  return (
    <>
      <PageHeader title="Categories" subtitle="Group equipment, e.g. Construction > Excavators." actions={<button className="btn btn-primary" onClick={() => setForm('new')}>+ Add category</button>} />
      <FilterBar placeholder="Search categories..." values={list.params} onChange={list.setFilter} filters={[{ name: 'status', label: 'All statuses', options: [{ value: 'active', label: 'Active' }, { value: 'inactive', label: 'Inactive' }] }]} />
      <DataTable columns={columns} list={list} empty="No categories yet." />
      {form && <CategoryModal category={form === 'new' ? null : form} parents={all || []} onClose={() => setForm(null)} onSaved={refresh} />}
      {confirm && (
        <ConfirmModal title="Delete category?" message={`Delete "${confirm.name}"? Categories that still have sub-categories or equipment cannot be deleted.`} confirmLabel="Delete" danger onClose={() => setConfirm(null)}
          onConfirm={async () => { try { await adminApi.categories.remove(confirm._id); successToast('Category deleted'); refresh() } catch (e) { errorToast(e); throw e } }} />
      )}
    </>
  )
}

export default CategoryList
