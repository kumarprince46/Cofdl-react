import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import useList from 'hooks/useList'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import { QUOTE_STATUSES, toOptions } from 'utils/constants'
import { formatDate, formatMoney } from 'utils/format'

const QuoteList = () => {
  const [sp] = useSearchParams()
  const list = useList(adminApi.quotes.list, { keyword: '', status: sp.get('status') || '' })
  const navigate = useNavigate()
  const columns = [
    { key: 'quoteNo', header: 'Quote', render: (q) => <strong>{q.quoteNo}</strong> },
    { key: 'enquiry', header: 'Enquiry', render: (q) => q.enquiry?.enquiryNo },
    { key: 'customer', header: 'Customer', render: (q) => <><div className="text-dark">{q.customer?.name}</div><small className="text-muted">{q.customer?.company}</small></> },
    { key: 'total', header: 'Total', className: 'text-end', render: (q) => formatMoney(q.total, q.currency) },
    { key: 'validUntil', header: 'Valid until', render: (q) => formatDate(q.validUntil) },
    { key: 'status', header: 'Status', render: (q) => <StatusBadge value={q.status} /> },
    { key: 'createdAt', header: 'Created', render: (q) => formatDate(q.createdAt) }
  ]
  return (
    <>
      <PageHeader title="Quotes" subtitle="Create quotes from an enquiry. Customers accept or reject them in their portal." />
      <FilterBar placeholder="Search quote number..." values={list.params} onChange={list.setFilter}
        filters={[{ name: 'status', label: 'All statuses', options: toOptions(QUOTE_STATUSES) }]} />
      <DataTable columns={columns} list={list} onRowClick={(q) => navigate(`/admin/quotes/${q._id}`)} empty="No quotes yet. Open an enquiry and choose Create quote." />
    </>
  )
}

export default QuoteList
