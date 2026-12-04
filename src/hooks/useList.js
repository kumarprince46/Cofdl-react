import { useCallback, useEffect, useRef, useState } from 'react'
import { getErrorMessage } from 'api/apiClient'

// Paged list with filters. `fetcher(params)` must return the API page shape
// { docs, totalDocs, page, totalPages, ... }.
//   const list = useList(adminApi.enquiries.list, { status: '' })
//   list.setFilter({ status: 'new' })   // resets to page 1
//   list.setPage(3)
//   list.reload()
export default function useList(fetcher, defaults = {}) {
  const [params, setParams] = useState({ page: 1, pageSize: 10, ...defaults })
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [tick, setTick] = useState(0)
  const fetcherRef = useRef(fetcher)
  fetcherRef.current = fetcher

  useEffect(() => {
    let alive = true
    setLoading(true)
    // Empty filters are not sent.
    const query = Object.fromEntries(Object.entries(params).filter(([, v]) => v !== '' && v !== null && v !== undefined))
    fetcherRef.current(query)
      .then((res) => alive && (setData(res), setError('')))
      .catch((e) => alive && setError(getErrorMessage(e)))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [params, tick])

  const setFilter = useCallback((patch) => setParams((p) => ({ ...p, ...patch, page: 1 })), [])
  const setPage = useCallback((page) => setParams((p) => ({ ...p, page })), [])
  const reload = useCallback(() => setTick((t) => t + 1), [])

  return {
    params,
    rows: data?.docs || [],
    totalDocs: data?.totalDocs || 0,
    page: data?.page || params.page,
    totalPages: data?.totalPages || 0,
    pageSize: params.pageSize,
    loading,
    error,
    setFilter,
    setPage,
    reload
  }
}
