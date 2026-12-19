
import { useEffect } from 'react'
import { Link, useParams } from 'react-router'
import { useVendor } from '../hooks/useVendor.js'
import { useAuth } from '../hooks/useAuth.js'
import { addRecentVendor } from '../services/recent.js'
import MenuList from '../components/MenuList.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

function VendorPage() {
  const { id } = useParams()
  const { user } = useAuth()
  const { vendor, menu, loading, error } = useVendor(id)

  useEffect(() => {
    if (!user || !vendor) return

    addRecentVendor(user.uid, vendor).catch((err) => {
      console.error('Could not save recently viewed vendor:', err)
    })
  }, [user, vendor])

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={() => window.location.reload()} />
  if (!vendor) return <p>Vendor not found. <Link to="/">Back to vendors</Link></p>

  // Each cart line must know its vendor, so orders can be split per vendor.
  // Week 7: carry the vendor owner's UID onto each item for order tracking.
  const items = menu.map((item) => ({
    ...item,
    vendorName: vendor.name,
    vendorOwnerUid: vendor.ownerUid ?? null,
  }))

  return (
    <section>
      <p><Link to="/">← All vendors</Link></p>
      <h2 className="section-title">{vendor.name}</h2>
      <p className="muted">{vendor.location} · {vendor.openHours}</p>
      <MenuList items={items} />
    </section>
  )
}

export default VendorPage
