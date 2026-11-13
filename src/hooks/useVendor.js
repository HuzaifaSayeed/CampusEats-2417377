import { useEffect, useState } from 'react'
import { subscribeToVendor, subscribeToMenu } from '../services/vendors.js'

export function useVendor(vendorId) {
  const [vendor, setVendor] = useState(undefined) // undefined = loading, null = not found[cite: 33]
  const [menu, setMenu] = useState([])
  const [error, setError] = useState(null)

  useEffect(() => {
    const stopVendor = subscribeToVendor(vendorId, setVendor, (err) =>
      setError(err.message)
    )
    const stopMenu = subscribeToMenu(vendorId, setMenu, (err) =>
      setError(err.message)
    )

    // TODO 2: Clean up both live listeners on unmount or shop change[cite: 18, 33]
    return () => {
      stopVendor()
      stopMenu()
    }
  }, [vendorId])

  return { vendor, menu, loading: vendor === undefined && !error, error }
}