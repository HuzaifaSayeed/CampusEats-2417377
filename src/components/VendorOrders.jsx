import { useSubscription } from '../hooks/useSubscription.js'
import { subscribeToVendorOrders, updateOrderStatus, STATUSES } from '../services/orders.js'

function VendorOrders({ ownerUid }) {
  const { data: orders } = useSubscription(subscribeToVendorOrders, [ownerUid], [])
  const active = orders.filter((o) => o.status !== 'Collected')

  return (
    <div className="card">
      <h3>Incoming orders ({active.length})</h3>
      {active.length === 0 && <p className="muted">No active orders right now.</p>}
      <ul className="cart-list">
        {active.map((order) => {
          const next = STATUSES[STATUSES.indexOf(order.status) + 1]
          return (
            <li key={order.id} className="cart-line">
              <div>
                <p className="cart-name">
                  {order.studentName} · {order.pickupTime}
                </p>
                <ul className="muted">
                  {order.items.map((i, idx) => (
                    <li key={idx}>
                      {i.qty}x {i.name}
                      {i.note ? <em> — Note: "{i.note}"</em> : ''}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="row">
                <span className="tag">{order.status}</span>
                {next && (
                  <button
                    type="button"
                    className="btn btn-small"
                    onClick={() => updateOrderStatus(order.id, next)}
                  >
                    Mark {next}
                  </button>
                )}
              </div>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

export default VendorOrders