import React from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { adminApi } from 'api/endpoints'
import useList from 'hooks/useList'
import useAsync from 'hooks/useAsync'
import PageHeader from 'component/common/PageHeader'
import FilterBar from 'component/common/FilterBar'
import DataTable from 'component/common/DataTable'
import StatusBadge from 'component/common/StatusBadge'
import { ENQUIRY_STATUSES, ENQUIRY_PRIORITIES, toOptions } from 'utils/constants'
import { formatDate, fullName } from 'utils/format'

const EnquiryList = () => {
  const [sp] = useSearchParams()
  const list = useList(adminApi.enquiries.list, {
    keyword: '',
    status: sp.get('status') || '',
    priority: '',
    assignedTo: sp.get('assignedTo') || '',
    customer: sp.get('customer') || ''
  })
  const navigate = useNavigate()
  const { data: staff } = useAsync(() => adminApi.staff.options(), [])

  const assignOptions = [
    { value: 'me', label: 'Assigned to me' },
    { value: 'unassigned', label: 'Unassigned' },
    ...(staff || []).map((s) => ({ value: s._id, label: fullName(s) }))
  ]

  const columns = [
    { key: 'enquiryNo', header: 'No.', render: (e) => <strong>{e.enquiryNo}</strong> },
    { key: 'contact', header: 'Customer', render: (e) => <><div className="text-dark">{e.contact?.name}</div><small className="text-muted">{e.contact?.company || e.contact?.email}</small></> },
    { key: 'equipment', header: 'Equipment', render: (e) => e.equipment?.name || e.equipmentName || e.category?.name || '-' },
    { key: 'quantity', header: 'Qty' },
    { key: 'status', header: 'Status', render: (e) => <StatusBadge value={e.status} /> },
    { key: 'priority', header: 'Priority', render: (e) => <StatusBadge value={e.priority} /> },
    { key: 'assignedTo', header: 'Assigned to', render: (e) => (e.assignedTo ? fullName(e.assignedTo) : <span className="text-muted">Unassigned</span>) },
    { key: 'createdAt', header: 'Received', render: (e) => formatDate(e.createdAt) }
  ]

  return (
    <>
      <PageHeader title="Enquiries" subtitle="Quote requests from the website and customer portal." />
      <FilterBar placeholder="Search number, customer, equipment..." values={list.params} onChange={list.setFilter}
        filters={[
          { name: 'status', label: 'All statuses', options: toOptions(ENQUIRY_STATUSES) },
          { name: 'priority', label: 'All priorities', options: toOptions(ENQUIRY_PRIORITIES) },
          { name: 'assignedTo', label: 'Anyone', options: assignOptions }
        ]} />
      <DataTable columns={columns} list={list} onRowClick={(e) => navigate(`/admin/enquiries/${e._id}`)} empty="No enquiries match your filters." />
    </>
  )
}

export default EnquiryList
