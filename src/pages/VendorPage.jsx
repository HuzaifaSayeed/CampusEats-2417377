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
  if (error) return <ErrorMessage message={error} />
  if (!vendor) {
    return (
      <main className="container">
        <p className="muted">Vendor not found.</p>
        <Link className="link" to="/">← All vendors</Link>
      </main>
    )
  }

  const enrichedMenu = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  return (
    <main className="container">
      <Link className="link" to="/">← All vendors</Link>
      <div className="vendor-header">
        <h2>{vendor.name}</h2>
        <p className="muted">
          {vendor.location} · {vendor.openHours} ·{' '}
          <span className={vendor.isOpen ? 'open' : 'closed'}>
            {vendor.isOpen ? 'Open now' : 'Closed'}
          </span>
        </p>
      </div>
      <MenuList items={enrichedMenu} isOpen={vendor.isOpen} onAdd={addToCart} />
    </main>
  )
}

export default VendorPage