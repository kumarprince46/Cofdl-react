import React, { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import { Field } from 'component/common/Field'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { CURRENCIES } from 'utils/constants'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatMoney, plusDaysInput, toDateInput, todayInput } from 'utils/format'

const blankItem = (description = '', quantity = 1) => ({ equipment: '', description, quantity, unitPrice: '' })
const num = (v) => (v === '' || v === null || Number.isNaN(Number(v)) ? 0 : Number(v))
const round2 = (n) => Math.round((n + Number.EPSILON) * 100) / 100

// Create a quote from an enquiry (?enquiry=ID), or edit a draft (/quotes/:id/edit).
const QuoteForm = () => {
  const { id } = useParams()
  const [sp] = useSearchParams()
  const navigate = useNavigate()
  const editing = !!id

  const { data: quote, loading: loadingQuote, error: quoteError } = useAsync(() => (editing ? adminApi.quotes.get(id) : Promise.resolve(null)), [id])
  const enquiryId = editing ? quote?.enquiry?._id : sp.get('enquiry')
  const { data: enquiry, loading: loadingEnq, error: enqError } = useAsync(() => (enquiryId ? adminApi.enquiries.get(enquiryId) : Promise.resolve(null)), [enquiryId])
  const { data: equipment } = useAsync(() => adminApi.equipment.options(), [])

  const [f, setF] = useState(null)
  const [busy, setBusy] = useState(false)

  // Fill the form once the data it depends on has loaded.
  useEffect(() => {
    if (f) return
    if (editing && quote) {
      setF({
        items: quote.items.map((i) => ({ equipment: i.equipment?._id || '', description: i.description, quantity: i.quantity, unitPrice: i.unitPrice })),
        currency: quote.currency, discount: quote.discount, taxPercent: quote.taxPercent, shippingCost: quote.shippingCost,
        validUntil: toDateInput(quote.validUntil), deliveryTerms: quote.deliveryTerms || '', paymentTerms: quote.paymentTerms || '', notes: quote.notes || ''
      })
    } else if (!editing && enquiry) {
      setF({
        items: [{ ...blankItem(enquiry.equipment?.name || enquiry.equipmentName || '', enquiry.quantity || 1), equipment: enquiry.equipment?._id || '' }],
        currency: 'USD', discount: 0, taxPercent: 0, shippingCost: 0, validUntil: plusDaysInput(14), deliveryTerms: '', paymentTerms: '', notes: ''
      })
    }
  }, [editing, quote, enquiry, f])

  // Live preview only. The server recalculates the real totals.
  const totals = useMemo(() => {
    if (!f) return null
    const subtotal = round2(f.items.reduce((s, i) => s + num(i.quantity) * num(i.unitPrice), 0))
    const taxAmount = round2(((subtotal - num(f.discount)) * num(f.taxPercent)) / 100)
    return { subtotal, taxAmount, total: round2(subtotal - num(f.discount) + taxAmount + num(f.shippingCost)) }
  }, [f])

  if (!editing && !enquiryId) return <ErrorState message="Open an enquiry and choose Create quote." />
  if (quoteError || enqError) return <ErrorState message={quoteError || enqError} />
  if (!f || loadingQuote || loadingEnq) return <Spinner />
  if (editing && quote.status !== 'draft') return <ErrorState message="Only draft quotes can be edited." />

  const set = (name) => (e) => setF((v) => ({ ...v, [name]: e.target.value }))
  const setItem = (idx, patch) => setF((v) => ({ ...v, items: v.items.map((it, i) => (i === idx ? { ...it, ...patch } : it)) }))
  const pickEquipment = (idx, eqId) => {
    const eq = (equipment || []).find((x) => x._id === eqId)
    setItem(idx, { equipment: eqId, ...(eq ? { description: eq.name } : {}) })
  }

  const save = async (send) => {
    setBusy(true)
    try {
      const payload = {
        ...f,
        enquiry: enquiryId,
        items: f.items.map((i) => ({ equipment: i.equipment || null, description: i.description, quantity: num(i.quantity), unitPrice: num(i.unitPrice) })),
        discount: num(f.discount), taxPercent: num(f.taxPercent), shippingCost: num(f.shippingCost),
        send
      }
      const saved = editing ? await adminApi.quotes.update(id, payload) : await adminApi.quotes.create(payload)
      successToast(send ? 'Quote sent to the customer' : 'Draft saved')
      navigate(`/admin/quotes/${saved._id}`)
    } catch (err) {
      errorToast(err)
      setBusy(false)
    }
  }

  const submit = (e) => { e.preventDefault(); save(false) }
  const cust = enquiry?.contact

  return (
    <>
      <PageHeader title={editing ? `Edit ${quote.quoteNo}` : 'New quote'} subtitle={cust ? `For ${cust.name}${cust.company ? ` (${cust.company})` : ''} - ${enquiry.enquiryNo}` : undefined}
        actions={<Link className="btn btn-light" to={enquiryId ? `/admin/enquiries/${enquiryId}` : '/admin/quotes'}>Cancel</Link>} />
      <form onSubmit={submit}>
        <div className="card panel-card mb-4">
          <div className="card-header">Items</div>
          <div className="card-body">
            {f.items.map((it, idx) => (
              <div key={idx} className="row g-2 align-items-end mb-3 pb-3 border-bottom">
                <Field className="col-lg-3" as="select" label={idx === 0 ? 'Catalogue item (optional)' : undefined} value={it.equipment} onChange={(e) => pickEquipment(idx, e.target.value)} aria-label="Catalogue item">
                  <option value="">Custom item</option>
                  {(equipment || []).map((eq) => <option key={eq._id} value={eq._id}>{eq.name}</option>)}
                </Field>
                <Field className="col-lg-4" label={idx === 0 ? 'Description' : undefined} value={it.description} onChange={(e) => setItem(idx, { description: e.target.value })} required aria-label="Description" />
                <Field className="col-4 col-lg-1" label={idx === 0 ? 'Qty' : undefined} type="number" min="1" value={it.quantity} onChange={(e) => setItem(idx, { quantity: e.target.value })} required aria-label="Quantity" />
                <Field className="col-8 col-lg-2" label={idx === 0 ? 'Unit price' : undefined} type="number" min="0" step="0.01" value={it.unitPrice} onChange={(e) => setItem(idx, { unitPrice: e.target.value })} required aria-label="Unit price" />
                <div className="col-12 col-lg-2 d-flex align-items-center justify-content-between mb-3">
                  <strong>{formatMoney(num(it.quantity) * num(it.unitPrice), f.currency)}</strong>
                  {f.items.length > 1 && <button type="button" className="btn btn-sm btn-outline-danger" onClick={() => setF((v) => ({ ...v, items: v.items.filter((_, i) => i !== idx) }))} aria-label="Remove item">Remove</button>}
                </div>
              </div>
            ))}
            <button type="button" className="btn btn-outline-primary btn-sm" onClick={() => setF((v) => ({ ...v, items: [...v.items, blankItem()] }))}>+ Add item</button>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-lg-7">
            <div className="card panel-card">
              <div className="card-header">Terms</div>
              <div className="card-body">
                <div className="row">
                  <Field className="col-sm-4 mb-3" as="select" label="Currency" value={f.currency} onChange={set('currency')}>{CURRENCIES.map((c) => <option key={c}>{c}</option>)}</Field>
                  <Field className="col-sm-4 mb-3" label="Valid until" type="date" min={todayInput()} value={f.validUntil} onChange={set('validUntil')} required />
                  <Field className="col-sm-4 mb-3" label="Tax %" type="number" min="0" max="100" step="0.01" value={f.taxPercent} onChange={set('taxPercent')} />
                  <Field className="col-sm-6 mb-3" label="Discount (amount)" type="number" min="0" step="0.01" value={f.discount} onChange={set('discount')} />
                  <Field className="col-sm-6 mb-3" label="Shipping" type="number" min="0" step="0.01" value={f.shippingCost} onChange={set('shippingCost')} />
                </div>
                <Field label="Delivery terms" placeholder="e.g. FOB Mumbai, 6-8 weeks" value={f.deliveryTerms} onChange={set('deliveryTerms')} />
                <Field label="Payment terms" placeholder="e.g. 30% advance, balance before dispatch" value={f.paymentTerms} onChange={set('paymentTerms')} />
                <Field as="textarea" rows="3" label="Notes for the customer" value={f.notes} onChange={set('notes')} className="mb-0" />
              </div>
            </div>
          </div>
          <div className="col-lg-5">
            <div className="card panel-card">
              <div className="card-header">Total (preview)</div>
              <div className="card-body">
                <div className="total-box">
                  <div className="row-line"><span>Subtotal</span><span>{formatMoney(totals.subtotal, f.currency)}</span></div>
                  {num(f.discount) > 0 && <div className="row-line"><span>Discount</span><span>-{formatMoney(num(f.discount), f.currency)}</span></div>}
                  {num(f.taxPercent) > 0 && <div className="row-line"><span>Tax</span><span>{formatMoney(totals.taxAmount, f.currency)}</span></div>}
                  {num(f.shippingCost) > 0 && <div className="row-line"><span>Shipping</span><span>{formatMoney(num(f.shippingCost), f.currency)}</span></div>}
                  <div className="row-line grand"><span>Total</span><span>{formatMoney(totals.total, f.currency)}</span></div>
                </div>
                <div className="d-grid gap-2 mt-3">
                  <button type="button" className="btn btn-primary" disabled={busy} onClick={() => save(true)}>{busy ? 'Saving...' : 'Save and send to customer'}</button>
                  <button className="btn btn-outline-primary" disabled={busy}>Save as draft</button>
                </div>
                <small className="text-muted d-block mt-2">Drafts are not visible to the customer. The server recalculates totals when you save.</small>
              </div>
            </div>
          </div>
        </div>
      </form>
    </>
  )
}

export default QuoteForm
