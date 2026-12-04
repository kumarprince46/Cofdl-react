import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatusBadge from 'component/common/StatusBadge'
import ConfirmModal from 'component/common/ConfirmModal'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDate, formatDateTime } from 'utils/format'

const CustomerDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: c, loading, error, reload } = useAsync(() => adminApi.customers.get(id), [id])
  const [confirmDelete, setConfirmDelete] = useState(false)

  if (loading && !c) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const act = (fn, msg) => async () => { try { await fn(); successToast(msg); reload() } catch (e) { errorToast(e) } }

  return (
    <>
      <PageHeader
        title={c.name}
        subtitle={c.company}
        actions={<>
          {!c.isPasswordSet && <button className="btn btn-outline-primary" onClick={act(() => adminApi.customers.resendInvite(id), 'Invite sent')}>Resend invite</button>}
          <button className="btn btn-outline-primary" onClick={act(() => adminApi.customers.setStatus(id, c.status === 'active' ? 'inactive' : 'active'), 'Status updated')}>{c.status === 'active' ? 'Deactivate' : 'Activate'}</button>
          <button className="btn btn-outline-danger" onClick={() => setConfirmDelete(true)}>Delete</button>
        </>}
      />
      <div className="row g-4">
        <div className="col-lg-5">
          <div className="card panel-card">
            <div className="card-header">Profile</div>
            <div className="card-body">
              <dl className="kv">
                <dt>Status</dt><dd><StatusBadge value={c.status} /></dd>
                <dt>Email</dt><dd>{c.email}</dd>
                <dt>Phone</dt><dd>{c.phone || '-'}</dd>
                <dt>Country</dt><dd>{[c.city, c.country].filter(Boolean).join(', ') || '-'}</dd>
                <dt>Address</dt><dd>{c.address || '-'}</dd>
                <dt>Portal access</dt><dd>{c.isPasswordSet ? 'Password set' : 'Has not set a password yet'}</dd>
                <dt>Last login</dt><dd>{formatDateTime(c.lastLoginAt)}</dd>
                <dt>Joined</dt><dd>{formatDate(c.createdAt)} ({c.source})</dd>
              </dl>
            </div>
          </div>
        </div>
        <div className="col-lg-7">
          <div className="row g-3 mb-3">
            <div className="col-6"><div className="card panel-card"><div className="card-body"><div className="stat-value h3 mb-0">{c.stats.enquiries}</div><small className="text-muted">Enquiries</small></div></div></div>
            <div className="col-6"><div className="card panel-card"><div className="card-body"><div className="stat-value h3 mb-0">{c.stats.quotes}</div><small className="text-muted">Quotes</small></div></div></div>
          </div>
          <div className="card panel-card">
            <div className="card-header d-flex justify-content-between"><span>Recent enquiries</span><Link className="small fw-normal" to={`/admin/enquiries?customer=${c._id}`}>View all</Link></div>
            <ul className="list-group list-group-flush">
              {!c.recentEnquiries.length && <li className="list-group-item text-muted">No enquiries.</li>}
              {c.recentEnquiries.map((e) => (
                <li key={e._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span><Link to={`/admin/enquiries/${e._id}`}>{e.enquiryNo}</Link> <span className="text-muted ms-2">{e.equipment?.name || e.equipmentName}</span></span>
                  <StatusBadge value={e.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
      {confirmDelete && (
        <ConfirmModal title="Delete customer?" message="This permanently removes the account. Customers with enquiries cannot be deleted; deactivate them instead." confirmLabel="Delete" danger
          onClose={() => setConfirmDelete(false)}
          onConfirm={async () => { try { await adminApi.customers.remove(id); successToast('Customer deleted'); navigate('/admin/customers') } catch (e) { errorToast(e); throw e } }} />
      )}
    </>
  )
}

export default CustomerDetail
