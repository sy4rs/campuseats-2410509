
import {
  doc,
  getDoc,
  setDoc,
  onSnapshot,
  serverTimestamp,
} from 'firebase/firestore'

import { db } from '../firebase.js'

// Save a recently viewed vendor for the signed-in user.
export async function addRecentVendor(uid, vendor) {
  const recentRef = doc(db, 'recent', uid)

  const snapshot = await getDoc(recentRef)
  const existing = snapshot.exists()
    ? snapshot.data().vendors ?? []
    : []

  const updated = [
    {
      id: vendor.id,
      name: vendor.name,
    },
    ...existing.filter((item) => item.id !== vendor.id),
  ].slice(0, 5)

  await setDoc(
    recentRef,
    {
      vendors: updated,
      updatedAt: serverTimestamp(),
    },
    { merge: true },
  )
}

// Listen to recently viewed vendors in real time.
export function subscribeToRecentVendors(uid, onData, onError) {
  return onSnapshot(
    doc(db, 'recent', uid),
    (snapshot) => {
      onData(
        snapshot.exists()
          ? snapshot.data().vendors ?? []
          : [],
      )
    },
    onError,
  )
}
