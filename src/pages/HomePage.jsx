import { useVendors } from '../hooks/useVendors.js'
import { useOnlineStatus } from '../hooks/useOnlineStatus.js'
import { Loading, ErrorMessage } from '../components/Status.jsx'
import VendorCard from '../components/VendorCard.jsx'

function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  const online = useOnlineStatus()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  // Offline on the very first visit: nothing is cached yet
  if (!online && vendors.length === 0) {
    return (
      <main className="container">
        <p className="muted">Connect once to download the menus.</p>
      </main>
    )
  }

  return (
    <main className="container">
      <h2 className="section-title">Choose a vendor</h2>

      {vendors.length === 0 ? (
        <p className="muted">No vendors found.</p>
      ) : (
        <div className="vendor-grid">
          {vendors.map((vendor) => (
            <VendorCard key={vendor.id} vendor={vendor} />
          ))}
        </div>
      )}
    </main>
  )
}

export default HomePage