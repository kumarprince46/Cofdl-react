import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { customerApi, publicApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import { Field, useFormState } from 'component/common/Field'
import { ENQUIRY_PURPOSES, toOptions } from 'utils/constants'
import { successToast, errorToast } from 'utils/toastMessage'

const NewEnquiry = () => {
  const navigate = useNavigate()
  const { data: equipment } = useAsync(() => publicApi.equipment({ pageSize: 100 }), [])
  const { values, set } = useFormState({ equipment: '', equipmentName: '', quantity: 1, purpose: 'buy', requiredBy: '', deliveryLocation: '', budget: '', message: '' })
  const [busy, setBusy] = useState(false)

  const submit = async (e) => {
    e.preventDefault()
    if (!values.equipment && !values.equipmentName.trim()) return errorToast('Choose an item or describe what you need')
    setBusy(true)
    try {
      const created = await customerApi.enquiries.create({ ...values, equipment: values.equipment || null, quantity: Number(values.quantity) || 1, requiredBy: values.requiredBy || null })
      successToast('Enquiry sent')
      navigate(`/customer/enquiries/${created._id}`)
    } catch (err) { errorToast(err); setBusy(false) }
  }

  return (
    <>
      <PageHeader title="New enquiry" subtitle="Tell us what you need and we will send a quote." actions={<Link className="btn btn-light" to="/customer/enquiries">Cancel</Link>} />
      <form className="card panel-card" onSubmit={submit}>
        <div className="card-body">
          <div className="row">
            <Field className="col-md-6 mb-3" as="select" label="Equipment from our catalogue" value={values.equipment} onChange={set('equipment')}>
              <option value="">Not listed / other</option>
              {(equipment?.docs || []).map((x) => <option key={x._id} value={x._id}>{x.name}</option>)}
            </Field>
            <Field className="col-md-6 mb-3" label="Or describe the equipment" placeholder="e.g. 50 ton mobile crane" value={values.equipmentName} onChange={set('equipmentName')} maxLength={150} />
            <Field className="col-md-3 mb-3" label="Quantity" type="number" min="1" value={values.quantity} onChange={set('quantity')} required />
            <Field className="col-md-3 mb-3" as="select" label="Purpose" value={values.purpose} onChange={set('purpose')}>{toOptions(ENQUIRY_PURPOSES).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}</Field>
            <Field className="col-md-3 mb-3" label="Needed by" type="date" value={values.requiredBy} onChange={set('requiredBy')} />
            <Field className="col-md-3 mb-3" label="Budget" placeholder="Optional" value={values.budget} onChange={set('budget')} />
          </div>
          <Field label="Delivery location" value={values.deliveryLocation} onChange={set('deliveryLocation')} />
          <Field as="textarea" rows="5" label="Message" value={values.message} onChange={set('message')} required maxLength={3000} hint="Capacity, site conditions, attachments needed, anything that helps us quote accurately." />
          <button className="btn btn-primary" disabled={busy}>{busy ? 'Sending...' : 'Send enquiry'}</button>
        </div>
      </form>
    </>
  )
}

export default NewEnquiry
