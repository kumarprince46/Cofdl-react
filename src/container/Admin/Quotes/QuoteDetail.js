import React, { useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatusBadge from 'component/common/StatusBadge'
import ConfirmModal from 'component/common/ConfirmModal'
import QuoteSummary from 'component/common/QuoteSummary'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDateTime, fullName } from 'utils/format'

const QuoteDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: q, loading, error, reload } = useAsync(() => adminApi.quotes.get(id), [id])
  const [confirm, setConfirm] = useState(null) // 'send' | 'delete'

  if (loading && !q) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const draft = q.status === 'draft'

  return (
    <>
      <PageHeader
        title={<>{q.quoteNo} <StatusBadge value={q.status} /></>}
        subtitle={`For ${q.customer?.name}${q.customer?.company ? ` (${q.customer.company})` : ''}`}
        actions={<>
          <Link className="btn btn-light" to={`/admin/enquiries/${q.enquiry?._id}`}>Enquiry {q.enquiry?.enquiryNo}</Link>
          {draft && <Link className="btn btn-outline-primary" to={`/admin/quotes/${q._id}/edit`}>Edit</Link>}
          {draft && <button className="btn btn-primary" onClick={() => setConfirm('send')}>Send to customer</button>}
          {draft && <button className="btn btn-outline-danger" onClick={() => setConfirm('delete')}>Delete</button>}
        </>}
      />
      <div className="card panel-card mb-4">
        <div className="card-body"><QuoteSummary quote={q} /></div>
      </div>
      <div className="card panel-card">
        <div className="card-header">History</div>
        <div className="card-body">
          <dl className="kv">
            <dt>Prepared by</dt><dd>{fullName(q.createdBy)} on {formatDateTime(q.createdAt)}</dd>
            <dt>Sent</dt><dd>{formatDateTime(q.sentAt)}</dd>
            <dt>Customer response</dt><dd>{q.respondedAt ? `${q.status} on ${formatDateTime(q.respondedAt)}` : 'Waiting'}</dd>
            {q.customerRemark && <><dt>Customer remark</dt><dd>{q.customerRemark}</dd></>}
          </dl>
        </div>
      </div>

      {confirm === 'send' && (
        <ConfirmModal title="Send quote?" message={`${q.customer?.name} will be emailed and can accept or reject it from their portal. A sent quote can no longer be edited.`} confirmLabel="Send quote"
          onClose={() => setConfirm(null)}
          onConfirm={async () => { try { await adminApi.quotes.send(id); successToast('Quote sent'); reload() } catch (e) { errorToast(e); throw e } }} />
      )}
      {confirm === 'delete' && (
        <ConfirmModal title="Delete draft?" message="This draft quote will be permanently deleted." confirmLabel="Delete" danger
          onClose={() => setConfirm(null)}
          onConfirm={async () => { try { await adminApi.quotes.remove(id); successToast('Draft deleted'); navigate('/admin/quotes') } catch (e) { errorToast(e); throw e } }} />
      )}
    </>
  )
}

export default QuoteDetail
