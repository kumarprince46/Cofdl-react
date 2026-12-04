import { useCallback, useEffect, useRef, useState } from 'react'
import { getErrorMessage } from 'api/apiClient'

// Load one thing on mount (and again when `deps` change).
//   const { data, loading, error, reload } = useAsync(() => adminApi.dashboard(), [])
export default function useAsync(fn, deps = []) {
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const fnRef = useRef(fn)
  fnRef.current = fn

  const run = useCallback(() => {
    let alive = true
    setLoading(true)
    fnRef.current()
      .then((res) => alive && (setData(res), setError('')))
      .catch((e) => alive && setError(getErrorMessage(e)))
      .finally(() => alive && setLoading(false))
    return () => { alive = false }
  }, [])

  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => run(), [run, ...deps])

  return { data, loading, error, reload: run, setData }
}
