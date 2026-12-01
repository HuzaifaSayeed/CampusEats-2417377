import { useEffect, useState } from 'react'

// One hook for any "subscribeTo..." service function. deps = the arguments it needs.
export function useSubscription(subscribe, deps, initial = null) {
  const [data, setData] = useState(initial)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (deps.some((d) => d == null)) {
      setLoading(false)
      return
    }
    setLoading(true)
    setError(null)
    const unsubscribe = subscribe(
      ...deps,
      (value) => {
        setData(value)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      }
    )
    return unsubscribe
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)

  return { data, loading, error }
}