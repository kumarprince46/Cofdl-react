import React from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { customerApi } from 'api/endpoints'
import useList from 'hooks/useList'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import { ENQUIRY_STATUSES, toOptions } from 'utils/constants'
import { formatDate } from 'utils/format'

const EnquiryList = () => {
  const list = useList(customerApi.enquiries.list, { keyword: '', status: '' })
  const navigate = useNavigate()
  const columns = [
    { key: 'enquiryNo', header: 'No.', render: (e) => <strong>{e.enquiryNo}</strong> },
    { key: 'equipment', header: 'Equipment', render: (e) => e.equipment?.name || e.equipmentName || e.category?.name || '-' },
    { key: 'quantity', header: 'Qty' },
    { key: 'status', header: 'Status', render: (e) => <StatusBadge value={e.status} /> },
    { key: 'createdAt', header: 'Sent', render: (e) => formatDate(e.createdAt) }
  ]
  return (
    <>
      <PageHeader title="My enquiries" actions={<Link className="btn btn-primary" to="/customer/enquiries/new">+ New enquiry</Link>} />
      <FilterBar placeholder="Search..." values={list.params} onChange={list.setFilter} filters={[{ name: 'status', label: 'All statuses', options: toOptions(ENQUIRY_STATUSES) }]} />
      <DataTable columns={columns} list={list} onRowClick={(e) => navigate(`/customer/enquiries/${e._id}`)} empty="No enquiries yet." />
    </>
  )
}

export default EnquiryList
