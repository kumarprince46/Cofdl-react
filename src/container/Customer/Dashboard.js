import React from 'react'
import { Link } from 'react-router-dom'
import { customerApi } from 'api/endpoints'
import { useAuth } from 'context/AuthContext'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatCard from 'component/common/StatCard'
import StatusBadge from 'component/common/StatusBadge'
import { Spinner, ErrorState, EmptyState } from 'component/common/Spinner'
import { formatDate, formatMoney } from 'utils/format'

const I = (d) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>

const Dashboard = () => {
  const { customer } = useAuth()
  const { data, loading, error, reload } = useAsync(() => customerApi.dashboard(), [])
  if (loading && !data) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />
  const { counts, recentEnquiries, waitingQuotes } = data

  return (
    <>
      <PageHeader title={`Hello, ${customer.user.name.split(' ')[0]}`} subtitle="Follow your requests and review quotes from our team."
        actions={<Link className="btn btn-primary" to="/customer/enquiries/new">+ New enquiry</Link>} />
      <div className="row g-3 mb-4">
        <div className="col-6 col-lg-3"><StatCard label="Enquiries" value={counts.enquiries} tone="navy" to="/customer/enquiries" icon={I('M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z')} /></div>
        <div className="col-6 col-lg-3"><StatCard label="Open enquiries" value={counts.openEnquiries} tone="blue" to="/customer/enquiries" icon={I('M12 8v4l3 3M21 12a9 9 0 11-18 0 9 9 0 0118 0z')} /></div>
        <div className="col-6 col-lg-3"><StatCard label="Quotes to review" value={counts.quotesToReview} tone="primary" to="/customer/quotes?status=sent" icon={I('M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6')} /></div>
        <div className="col-6 col-lg-3"><StatCard label="Quotes accepted" value={counts.acceptedQuotes} tone="green" to="/customer/quotes?status=accepted" icon={I('M20 6L9 17l-5-5')} /></div>
      </div>

      {waitingQuotes.length > 0 && (
        <div className="alert alert-warning d-flex flex-wrap justify-content-between align-items-center" role="status">
          <span><strong>{waitingQuotes.length} quote{waitingQuotes.length > 1 ? 's' : ''}</strong> waiting for your decision.</span>
          <span>{waitingQuotes.map((q) => <Link key={q._id} className="btn btn-sm btn-primary ms-2" to={`/customer/quotes/${q._id}`}>{q.quoteNo} - {formatMoney(q.total, q.currency)} (until {formatDate(q.validUntil)})</Link>)}</span>
        </div>
      )}

      <div className="card panel-card">
        <div className="card-header d-flex justify-content-between"><span>Recent enquiries</span><Link to="/customer/enquiries" className="small fw-normal">View all</Link></div>
        {!recentEnquiries.length ? <EmptyState>You have not sent an enquiry yet.</EmptyState> : (
          <ul className="list-group list-group-flush">
            {recentEnquiries.map((e) => (
              <li key={e._id} className="list-group-item d-flex justify-content-between align-items-center">
                <span><Link to={`/customer/enquiries/${e._id}`}>{e.enquiryNo}</Link> <span className="text-muted ms-2">{e.equipment?.name || e.equipmentName}</span><br /><small className="text-muted">{formatDate(e.createdAt)}</small></span>
                <StatusBadge value={e.status} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  )
}

export default Dashboard
