import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import { useAuth, canAdmin } from 'context/AuthContext'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatusBadge from 'component/common/StatusBadge'
import MessageThread from 'component/common/MessageThread'
import ConfirmModal from 'component/common/ConfirmModal'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { ENQUIRY_STATUSES, ENQUIRY_PRIORITIES, toOptions } from 'utils/constants'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDate, formatDateTime, formatMoney, humanize, fullName } from 'utils/format'

const EnquiryDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { admin } = useAuth()
  const user = admin.user
  const { data: e, loading, error, reload } = useAsync(() => adminApi.enquiries.get(id), [id])
  const { data: staff } = useAsync(() => adminApi.staff.options(), [])
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (loading && !e) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const run = (fn, msg) => async (...args) => {
    try { await fn(...args); successToast(msg); reload() } catch (err) { errorToast(err) }
  }

  const c = e.contact
  const product = e.equipment?.name || e.equipmentName || e.category?.name || '-'

  return (
    <>
      <PageHeader
        title={`${e.enquiryNo}`}
        subtitle={`${c.name}${c.company ? ` - ${c.company}` : ''}`}
        actions={<>
          {canAdmin(user, 'quotes') && <Link className="btn btn-primary" to={`/admin/quotes/new?enquiry=${e._id}`}>Create quote</Link>}
          {user.role === 'superAdmin' && <button className="btn btn-outline-danger" onClick={() => setConfirmDelete(true)}>Delete</button>}
        </>}
      />
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card panel-card mb-4">
            <div className="card-header">Request</div>
            <div className="card-body">
              <dl className="kv">
                <dt>Equipment</dt><dd>{product}{e.equipment?.model ? ` (${e.equipment.model})` : ''}</dd>
                <dt>Quantity</dt><dd>{e.quantity}</dd>
                <dt>Purpose</dt><dd>{humanize(e.purpose)}</dd>
                <dt>Required by</dt><dd>{formatDate(e.requiredBy)}</dd>
                <dt>Delivery to</dt><dd>{e.deliveryLocation || '-'}</dd>
                <dt>Budget</dt><dd>{e.budget || '-'}</dd>
                <dt>Message</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{e.message || '-'}</dd>
                <dt>Customer</dt>
                <dd>
                  {canAdmin(user, 'customers') ? <Link to={`/admin/customers/${e.customer._id}`}>{c.name}</Link> : c.name}<br />
                  <small>{c.email}{c.phone ? ` - ${c.phone}` : ''}{c.country ? ` - ${[c.city, c.country].filter(Boolean).join(', ')}` : ''}</small>
                </dd>
                <dt>Received</dt><dd>{formatDateTime(e.createdAt)} ({e.source})</dd>
              </dl>
            </div>
          </div>

          <div className="card panel-card">
            <div className="card-header">Conversation</div>
            <div className="card-body">
              <MessageThread
                messages={e.messages}
                viewer="admin"
                allowInternal
                onSend={async (message, internal) => { await adminApi.enquiries.addMessage(id, { message, internal }); successToast(internal ? 'Note added' : 'Reply sent'); reload() }}
              />
            </div>
          </div>
        </div>

        <div className="col-lg-4">
          <div className="card panel-card mb-4">
            <div className="card-header">Manage</div>
            <div className="card-body">
              <label className="form-label small fw-semibold">Status</label>
              <select className="form-select mb-3" value={e.status} onChange={(ev) => run(() => adminApi.enquiries.update(id, { status: ev.target.value }), 'Status updated')()}>
                {toOptions(ENQUIRY_STATUSES).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <label className="form-label small fw-semibold">Priority</label>
              <select className="form-select mb-3" value={e.priority} onChange={(ev) => run(() => adminApi.enquiries.update(id, { priority: ev.target.value }), 'Priority updated')()}>
                {toOptions(ENQUIRY_PRIORITIES).map((o) => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
              <label className="form-label small fw-semibold">Assigned to</label>
              <select className="form-select" value={e.assignedTo?._id || ''} onChange={(ev) => run(() => adminApi.enquiries.assign(id, ev.target.value || null), 'Assignment updated')()}>
                <option value="">Unassigned</option>
                {(staff || []).map((s) => <option key={s._id} value={s._id}>{fullName(s)}{s._id === user._id ? ' (me)' : ''}</option>)}
              </select>
              {e.assignedTo?._id !== user._id && <button className="btn btn-link btn-sm px-0 mt-1" onClick={() => run(() => adminApi.enquiries.assign(id, user._id), 'Assigned to you')()}>Assign to me</button>}
            </div>
          </div>

          <div className="card panel-card mb-4">
            <div className="card-header">Quotes</div>
            <ul className="list-group list-group-flush">
              {!e.quotes.length && <li className="list-group-item text-muted small">No quotes yet.</li>}
              {e.quotes.map((q) => (
                <li key={q._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span><Link to={`/admin/quotes/${q._id}`}>{q.quoteNo}</Link><br /><small className="text-muted">{formatMoney(q.total, q.currency)}</small></span>
                  <StatusBadge value={q.status} />
                </li>
              ))}
            </ul>
          </div>

          <div className="card panel-card">
            <div className="card-header">Activity</div>
            <div className="card-body">
              <ul className="timeline">
                {[...e.activity].reverse().map((a) => (
                  <li key={a._id}><strong>{humanize(a.action)}</strong>{a.note ? ` - ${a.note}` : ''}<br /><small className="text-muted">{a.byName} - {formatDateTime(a.createdAt)}</small></li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {confirmDelete && (
        <ConfirmModal title="Delete enquiry?" message="The enquiry, its conversation and all its quotes will be permanently deleted." confirmLabel="Delete" danger
          onClose={() => setConfirmDelete(false)}
          onConfirm={async () => { try { await adminApi.enquiries.remove(id); successToast('Enquiry deleted'); navigate('/admin/enquiries') } catch (err) { errorToast(err); throw err } }} />
      )}
    </>
  )
}

export default EnquiryDetail
