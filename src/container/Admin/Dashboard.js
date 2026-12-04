import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import { useAuth, canAdmin } from 'context/AuthContext'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import StatCard from 'component/common/StatCard'
import StatusBadge from 'component/common/StatusBadge'
import { Spinner, ErrorState, EmptyState } from 'component/common/Spinner'
import { formatDate, formatMoney, fullName } from 'utils/format'

const I = (d) => <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={d} /></svg>

const Dashboard = () => {
  const { admin } = useAuth()
  const user = admin.user
  const location = useLocation()
  const { data, loading, error, reload } = useAsync(() => adminApi.dashboard(), [])
  const isSuper = user.role === 'superAdmin'

  if (loading && !data) return <Spinner />
  if (error) return <ErrorState message={error} onRetry={reload} />

  const { counts, enquiriesPerDay, enquiriesByStatus, recentEnquiries, acceptedValue } = data
  const max = Math.max(1, ...enquiriesPerDay.map((d) => d.count))
  const total30 = enquiriesPerDay.reduce((s, d) => s + d.count, 0)

  return (
    <>
      {location.state?.denied && <div className="alert alert-warning py-2">You do not have access to that page.</div>}
      <PageHeader title={`Welcome, ${user.firstName}`} subtitle={isSuper ? 'Overview of the whole business.' : 'Your support workspace.'} />

      <div className="row g-3 mb-4">
        <div className="col-6 col-xl-3"><StatCard label="New enquiries" value={counts.newEnquiries} tone="primary" to={canAdmin(user, 'enquiries') ? '/admin/enquiries?status=new' : undefined} icon={I('M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z')} /></div>
        <div className="col-6 col-xl-3"><StatCard label="Unassigned" value={counts.unassigned} tone="navy" to={canAdmin(user, 'enquiries') ? '/admin/enquiries?assignedTo=unassigned' : undefined} icon={I('M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8zM17 8l5 5M22 8l-5 5')} /></div>
        <div className="col-6 col-xl-3"><StatCard label="My open enquiries" value={counts.myOpen} tone="blue" to={canAdmin(user, 'enquiries') ? '/admin/enquiries?assignedTo=me' : undefined} icon={I('M9 11l3 3L22 4M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11')} /></div>
        <div className="col-6 col-xl-3"><StatCard label="Quotes awaiting reply" value={counts.pendingQuotes} tone="green" to={canAdmin(user, 'quotes') ? '/admin/quotes?status=sent' : undefined} icon={I('M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8zM14 2v6h6')} /></div>
        <div className="col-6 col-xl-3"><StatCard label="Total enquiries" value={counts.totalEnquiries} tone="navy" icon={I('M4 6h16M4 12h16M4 18h16')} /></div>
        <div className="col-6 col-xl-3"><StatCard label="Quotes accepted" value={counts.acceptedQuotes} tone="green" icon={I('M20 6L9 17l-5-5')} /></div>
        <div className="col-6 col-xl-3"><StatCard label="Customers" value={counts.customers} tone="blue" to={canAdmin(user, 'customers') ? '/admin/customers' : undefined} icon={I('M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2M9 11a4 4 0 100-8 4 4 0 000 8z')} /></div>
        {isSuper
          ? <div className="col-6 col-xl-3"><StatCard label="Support staff" value={counts.staff} tone="primary" to="/admin/staff" icon={I('M12 2l8 4v6c0 5-3.5 8.5-8 10-4.5-1.5-8-5-8-10V6z')} /></div>
          : <div className="col-6 col-xl-3"><StatCard label="Active equipment" value={counts.equipment} tone="primary" icon={I('M2 20h20M5 20V9l7-5 7 5v11')} /></div>}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="card panel-card h-100">
            <div className="card-header d-flex justify-content-between"><span>Enquiries, last 30 days</span><span className="text-muted fw-normal small">{total30} total</span></div>
            <div className="card-body">
              <div className="bar-chart" role="img" aria-label={`Bar chart of enquiries per day, ${total30} in the last 30 days`}>
                {enquiriesPerDay.map((d) => (
                  <div key={d.date} className={`bar${d.count ? '' : ' zero'}`} style={{ height: `${(d.count / max) * 100}%` }} title={`${formatDate(d.date)}: ${d.count}`} />
                ))}
              </div>
              <div className="chart-axis"><span>{formatDate(enquiriesPerDay[0].date)}</span><span>{formatDate(enquiriesPerDay[29].date)}</span></div>
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card panel-card h-100">
            <div className="card-header">Pipeline</div>
            <ul className="list-group list-group-flush">
              {['new', 'assigned', 'in_progress', 'quoted', 'won', 'lost', 'closed'].map((s) => (
                <li key={s} className="list-group-item d-flex justify-content-between align-items-center"><StatusBadge value={s} /><strong>{enquiriesByStatus[s] || 0}</strong></li>
              ))}
            </ul>
            {acceptedValue.length > 0 && (
              <div className="card-footer bg-white small">
                Accepted quote value: {acceptedValue.map((v) => formatMoney(v.total, v.currency)).join(' + ')}
              </div>
            )}
          </div>
        </div>

        {canAdmin(user, 'enquiries') && (
          <div className="col-12">
            <div className="card panel-card">
              <div className="card-header d-flex justify-content-between"><span>Latest enquiries</span><Link to="/admin/enquiries" className="small fw-normal">View all</Link></div>
              {!recentEnquiries.length ? <EmptyState>No enquiries yet.</EmptyState> : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead><tr><th>No.</th><th>Customer</th><th>Equipment</th><th>Status</th><th>Assigned</th><th>Received</th></tr></thead>
                    <tbody>
                      {recentEnquiries.map((e) => (
                        <tr key={e._id}>
                          <td><Link to={`/admin/enquiries/${e._id}`}>{e.enquiryNo}</Link></td>
                          <td>{e.contact?.name}</td>
                          <td>{e.equipment?.name || e.equipmentName || '-'}</td>
                          <td><StatusBadge value={e.status} /></td>
                          <td>{e.assignedTo ? fullName(e.assignedTo) : <span className="text-muted">Unassigned</span>}</td>
                          <td>{formatDate(e.createdAt)}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </>
  )
}

export default Dashboard
