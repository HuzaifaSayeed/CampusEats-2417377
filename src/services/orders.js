import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  writeBatch,
  updateDoc,
  deleteDoc,
  serverTimestamp,
} from 'firebase/firestore'
import { db } from '../firebase.js'

export const STATUSES = ['Received', 'Preparing', 'Ready', 'Collected']

// Groups cart lines by vendorId and returns the batch promise so callers decide whether to await
export function placeOrders(user, arg2, arg3, arg4, arg5) {
  let cartLines
  let details

  if (Array.isArray(arg2)) {
    cartLines = arg2
    details = arg3 || {}
  } else if (Array.isArray(arg3)) {
    details = arg2 || {}
    cartLines = arg3
  } else {
    details = { name: arg2, pickupTime: arg3, mahallah: arg4 }
    cartLines = arg5 || []
  }

  const studentName = details.name || details.studentName || user.displayName || ''
  const pickupTime = details.pickupTime || ''
  const mahallah = details.mahallah || ''

  const byVendor = {}
  for (const line of cartLines) {
    const product = line.item ?? line
    const vid = product.vendorId
    if (!byVendor[vid]) byVendor[vid] = []
    byVendor[vid].push({
      product,
      qty: line.qty ?? 1,
      note: line.note ?? product.note ?? '',
    })
  }

  const batch = writeBatch(db)
  for (const [vendorId, lines] of Object.entries(byVendor)) {
    const ref = doc(collection(db, 'orders'))
    const items = lines.map(({ product, qty, note }) => ({
      itemId: product.id,
      name: product.name,
      price: Number(product.price),
      qty,
      note: note.trim(),
    }))
    const total = items.reduce((sum, i) => sum + i.price * i.qty, 0)

    batch.set(ref, {
      studentUid: user.uid,
      studentName,
      vendorId,
      vendorName: lines[0].product.vendorName || vendorId,
      vendorOwnerUid: lines[0].product.vendorOwnerUid ?? null,
      items,
      total,
      pickupTime,
      mahallah,
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }

  return batch.commit()
}

// Live listener for a student's own orders
export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(collection(db, 'orders'), where('studentUid', '==', uid))
  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({
        id: d.id,
        ...d.data(),
        pending: d.metadata.hasPendingWrites,
      }))
      const seconds = (o) => o.createdAt?.seconds ?? Number.MAX_SAFE_INTEGER
      orders.sort((a, b) => seconds(b) - seconds(a))
      onData(orders, snapshot.metadata.fromCache)
    },
    onError
  )
}

// Live listener for a vendor's incoming orders
export function subscribeToVendorOrders(ownerUid, onData, onError) {
  const q = query(collection(db, 'orders'), where('vendorOwnerUid', '==', ownerUid))
  return onSnapshot(
    q,
    { includeMetadataChanges: true },
    (snapshot) =>
      onData(
        snapshot.docs.map((d) => ({
          id: d.id,
          ...d.data(),
          pending: d.metadata.hasPendingWrites,
        })),
        snapshot.metadata.fromCache
      ),
    onError
  )
}

export const updateOrderStatus = (orderId, status) =>
  updateDoc(doc(db, 'orders', orderId), { status })

export const changePickupTime = (orderId, pickupTime) =>
  updateDoc(doc(db, 'orders', orderId), { pickupTime })

export const cancelOrder = (orderId) =>
  deleteDoc(doc(db, 'orders', orderId))