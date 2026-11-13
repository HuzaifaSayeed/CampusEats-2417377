import {
  collection,
  doc,
  onSnapshot,
  query,
  where,
  serverTimestamp,
  writeBatch,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore'
import { db } from '../firebase.js'

// CREATE: Groups cart items by vendor and saves one order per shop in a single batch[cite: 19, 35]
export async function placeOrders(user, cart, details) {
  const byVendor = new Map()
  for (const line of cart) {
    const lines = byVendor.get(line.item.vendorId) ?? []
    byVendor.set(line.item.vendorId, [...lines, line])
  }

  const batch = writeBatch(db)
  for (const [vendorId, lines] of byVendor) {
    const ref = doc(collection(db, 'orders')) // Auto-generates a unique order ID[cite: 19, 35]
    batch.set(ref, {
      studentUid: user.uid,
      studentName: details.name,
      mahallah: details.mahallah,
      pickupTime: details.pickupTime,
      vendorId,
      vendorName: lines[0].item.vendorName,
      // Digit 7 Personal Feature: save each item's note inside the order document
      items: lines.map(({ item, qty, note }) => ({
        itemId: item.id,
        name: item.name,
        price: item.price,
        qty,
        note: note ?? '',
      })),
      total: lines.reduce((sum, { item, qty }) => sum + item.price * qty, 0),
      status: 'Received',
      createdAt: serverTimestamp(),
    })
  }

  await batch.commit()
}

// READ LIVE (TODO 3): Listens only to orders belonging to the signed-in student[cite: 20, 35]
export function subscribeToMyOrders(uid, onData, onError) {
  const q = query(collection(db, 'orders'), where('studentUid', '==', uid))

  return onSnapshot(
    q,
    (snapshot) => {
      const orders = snapshot.docs.map((d) => ({ id: d.id, ...d.data() }))
      // Sort newest first in JavaScript so no composite index is required[cite: 20, 35, 62]
      orders.sort(
        (a, b) =>
          (b.createdAt?.toMillis?.() ?? Date.now()) -
          (a.createdAt?.toMillis?.() ?? Date.now())
      )
      onData(orders)
    },
    onError
  )
}

// UPDATE: Changes only the pickupTime field[cite: 22, 38]
export function changePickupTime(orderId, pickupTime) {
  return updateDoc(doc(db, 'orders', orderId), { pickupTime })
}

// DELETE (TODO 5): Deletes the order document from Firestore[cite: 22, 38]
export function cancelOrder(orderId) {
  return deleteDoc(doc(db, 'orders', orderId))
}