import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { customerApi } from 'api/endpoints'
import useList from 'hooks/useList'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import { QUOTE_STATUSES, toOptions } from 'utils/constants'
import { formatDate, formatMoney } from 'utils/format'

const QuoteList = () => {
  const [sp] = useSearchParams()
  const list = useList(customerApi.quotes.list, { keyword: '', status: sp.get('status') || '' })
  const navigate = useNavigate()
  const columns = [
    { key: 'quoteNo', header: 'Quote', render: (q) => <strong>{q.quoteNo}</strong> },
    { key: 'enquiry', header: 'Enquiry', render: (q) => q.enquiry?.enquiryNo },
    { key: 'total', header: 'Total', className: 'text-end', render: (q) => formatMoney(q.total, q.currency) },
    { key: 'validUntil', header: 'Valid until', render: (q) => formatDate(q.validUntil) },
    { key: 'status', header: 'Status', render: (q) => <StatusBadge value={q.status} /> }
  ]
  return (
    <>
      <PageHeader title="My quotes" />
      <FilterBar placeholder="Search quote number..." values={list.params} onChange={list.setFilter} filters={[{ name: 'status', label: 'All statuses', options: toOptions(QUOTE_STATUSES.filter((s) => s !== 'draft')) }]} />
      <DataTable columns={columns} list={list} onRowClick={(q) => navigate(`/customer/quotes/${q._id}`)} empty="No quotes yet." />
    </>
  )
}

export default QuoteList
