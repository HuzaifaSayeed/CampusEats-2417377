import { useMyOrders } from '../hooks/useMyOrders.js'
import OrderStatus from '../components/OrderStatus.jsx'
import OrderActions from '../components/OrderActions.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function OrdersPage() {
  const { orders, loading, error, fromCache } = useMyOrders()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} />

  if (orders.length === 0) {
    return (
      <main className="container">
        <h2 className="section-title">My orders</h2>
        <p className="muted">No orders yet.</p>
      </main>
    )
  }

  return (
    <main className="container">
      <h2 className="section-title">My orders</h2>
      <p className="muted">Status updates appear here live.</p>
      {fromCache && (
        <p className="cache-note">Saved copy from your last connection.</p>
      )}
      <ul className="order-list">
        {orders.map((order) => (
          <li key={order.id} className="card">
            <p className="cart-name">
              {order.vendorName} · pickup {order.pickupTime}
            </p>
            <ul className="muted">
              {order.items.map((item, idx) => (
                <li key={item.itemId || idx}>
                  {item.qty}x {item.name}
                  {item.note && (
                    <span> — <em>Note: "{item.note}"</em></span>
                  )}
                </li>
              ))}
            </ul>
            <p className="muted">
              Placed{' '}
              {order.createdAt
                ? order.createdAt.toDate().toLocaleString('en-MY')
                : 'just now'}
            </p>
            <p className="price">RM {order.total.toFixed(2)}</p>
            <OrderStatus status={order.status} />
            {order.pending && (
              <p className="pending-note">
                Waiting to send: it will go automatically when you are online.
              </p>
            )}
            {order.status === 'Received' && <OrderActions order={order} />}
          </li>
        ))}
      </ul>
    </main>
  )
}

export default OrdersPage