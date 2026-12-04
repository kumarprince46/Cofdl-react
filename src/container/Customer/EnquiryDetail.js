import React from 'react'
import { Link, useParams } from 'react-router-dom'
import { customerApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatusBadge from 'component/common/StatusBadge'
import MessageThread from 'component/common/MessageThread'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { formatDate, formatDateTime, formatMoney, humanize } from 'utils/format'

const EnquiryDetail = () => {
  const { id } = useParams()
  const { data: e, loading, error, reload } = useAsync(() => customerApi.enquiries.get(id), [id])
  if (loading && !e) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  return (
    <>
      <PageHeader title={<>{e.enquiryNo} <StatusBadge value={e.status} /></>} subtitle={`Sent ${formatDateTime(e.createdAt)}`} actions={<Link className="btn btn-light" to="/customer/enquiries">All enquiries</Link>} />
      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card panel-card mb-4">
            <div className="card-header">Your request</div>
            <div className="card-body">
              <dl className="kv">
                <dt>Equipment</dt><dd>{e.equipment?.name || e.equipmentName || e.category?.name || '-'}</dd>
                <dt>Quantity</dt><dd>{e.quantity}</dd>
                <dt>Purpose</dt><dd>{humanize(e.purpose)}</dd>
                <dt>Needed by</dt><dd>{formatDate(e.requiredBy)}</dd>
                <dt>Delivery to</dt><dd>{e.deliveryLocation || '-'}</dd>
                <dt>Budget</dt><dd>{e.budget || '-'}</dd>
                <dt>Message</dt><dd style={{ whiteSpace: 'pre-wrap' }}>{e.message || '-'}</dd>
              </dl>
            </div>
          </div>
          <div className="card panel-card">
            <div className="card-header">Messages</div>
            <div className="card-body">
              <MessageThread messages={e.messages} viewer="customer" disabled={e.status === 'closed'}
                onSend={async (message) => { await customerApi.enquiries.reply(id, message); reload() }} />
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card panel-card">
            <div className="card-header">Quotes</div>
            <ul className="list-group list-group-flush">
              {!e.quotes.length && <li className="list-group-item text-muted small">No quote yet. We will email you when it is ready.</li>}
              {e.quotes.map((q) => (
                <li key={q._id} className="list-group-item d-flex justify-content-between align-items-center">
                  <span><Link to={`/customer/quotes/${q._id}`}>{q.quoteNo}</Link><br /><small className="text-muted">{formatMoney(q.total, q.currency)}</small></span>
                  <StatusBadge value={q.status} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default EnquiryDetail
