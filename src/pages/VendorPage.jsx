import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useCart } from '../hooks/useCart.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { vendor, menu, loading, error } = useVendor(id)
  const { addToCart } = useCart()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) {
    return (
      <main className="container">
        <p className="muted">Vendor not found.</p>
        <Link to="/">← All vendors</Link>
      </main>
    )
  }

  // Attach vendorName to every item so orders know which shop they belong to
  const items = menu.map((item) => ({ ...item, vendorName: vendor.name }))

  return (
    <main className="container">
      <p>
        <Link
          to="/"
          className="tag"
          style={{ textDecoration: 'none', padding: '0.35rem 0.75rem', fontSize: '0.85rem' }}
        >
          ← All vendors
        </Link>
      </p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={items} onAdd={addToCart} />
    </main>
  )
}

export default VendorPage