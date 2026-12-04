import React from 'react'
import { Spinner, ErrorState, EmptyState } from './Spinner'
import Pagination from './Pagination'

// columns: [{ key, header, render?: (row) => node, className? }]
// `list` is the object returned by useList().
const DataTable = ({ columns, list, rowKey = '_id', onRowClick, empty = 'No records found.' }) => (
  <div className="card panel-card">
    {list.error && <div className="p-3"><ErrorState message={list.error} onRetry={list.reload} /></div>}
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>{columns.map((c) => <th key={c.key} className={c.className}>{c.header}</th>)}</tr>
        </thead>
        <tbody>
          {list.rows.map((row) => (
            <tr key={row[rowKey]} onClick={onRowClick ? () => onRowClick(row) : undefined} className={onRowClick ? 'clickable' : ''}>
              {columns.map((c) => <td key={c.key} className={c.className}>{c.render ? c.render(row) : row[c.key]}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
    {list.loading && !list.rows.length && <Spinner />}
    {!list.loading && !list.error && !list.rows.length && <EmptyState>{empty}</EmptyState>}
    <Pagination page={list.page} totalPages={list.totalPages} totalDocs={list.totalDocs} pageSize={list.pageSize} onChange={list.setPage} />
  </div>
)

export default DataTable
