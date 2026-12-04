import React, { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { customerApi } from 'api/endpoints'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatusBadge from 'component/common/StatusBadge'
import Modal from 'component/common/Modal'
import QuoteSummary from 'component/common/QuoteSummary'
import { Field } from 'component/common/Field'
import { Spinner, ErrorState } from 'component/common/Spinner'
import { successToast, errorToast } from 'utils/toastMessage'
import { formatDateTime } from 'utils/format'

const QuoteDetail = () => {
  const { id } = useParams()
  const { data: q, loading, error, reload } = useAsync(() => customerApi.quotes.get(id), [id])
  const [action, setAction] = useState(null) // 'accept' | 'reject'
  const [remark, setRemark] = useState('')
  const [busy, setBusy] = useState(false)

  if (loading && !q) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const respond = async () => {
    setBusy(true)
    try {
      await customerApi.quotes.respond(id, { action, remark })
      successToast(action === 'accept' ? 'Quote accepted. Our team will contact you.' : 'Quote rejected')
      setAction(null); setRemark('')
      reload()
    } catch (err) { errorToast(err) } finally { setBusy(false) }
  }

  const open = q.status === 'sent'

  return (
    <>
      <PageHeader title={<>{q.quoteNo} <StatusBadge value={q.status} /></>} subtitle={`Enquiry ${q.enquiry?.enquiryNo}`}
        actions={<>
          <Link className="btn btn-light" to={`/customer/enquiries/${q.enquiry?._id}`}>View enquiry</Link>
          {open && <button className="btn btn-outline-danger" onClick={() => setAction('reject')}>Reject</button>}
          {open && <button className="btn btn-primary" onClick={() => setAction('accept')}>Accept quote</button>}
        </>} />
      {q.status === 'expired' && <div className="alert alert-secondary">This quote has expired. Message us on the enquiry if you would still like it.</div>}
      {q.respondedAt && <div className={`alert alert-${q.status === 'accepted' ? 'success' : 'secondary'}`}>You {q.status} this quote on {formatDateTime(q.respondedAt)}.{q.customerRemark ? ` Your remark: "${q.customerRemark}"` : ''}</div>}
      <div className="card panel-card"><div className="card-body"><QuoteSummary quote={q} /></div></div>

      {action && (
        <Modal title={action === 'accept' ? 'Accept this quote?' : 'Reject this quote?'} onClose={() => setAction(null)} busy={busy}
          footer={<><button className="btn btn-light" onClick={() => setAction(null)} disabled={busy}>Cancel</button><button className={`btn ${action === 'accept' ? 'btn-primary' : 'btn-danger'}`} onClick={respond} disabled={busy}>{busy ? 'Please wait...' : action === 'accept' ? 'Yes, accept' : 'Yes, reject'}</button></>}>
          <p>{action === 'accept' ? 'Our team will contact you to arrange the next steps. You cannot change your answer afterwards.' : 'You cannot change your answer afterwards. You can start a new enquiry any time.'}</p>
          <Field as="textarea" rows="3" label="Remark (optional)" value={remark} onChange={(e) => setRemark(e.target.value)} maxLength={1000} className="mb-0" />
        </Modal>
      )}
    </>
  )
}

export default QuoteDetail
