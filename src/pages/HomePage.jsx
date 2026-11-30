
import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useRecentVendors } from '../hooks/useRecentVendors.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

// Displays all vendors and the signed-in user's recently viewed vendors.
function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  const {
    recentlyViewed,
    loading: recentLoading,
    error: recentError,
  } = useRecentVendors()

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <section>
      {/* WEEK 6 PERSONAL FEATURE: RECENTLY VIEWED IN FIRESTORE */}
      {!recentLoading && !recentError && recentlyViewed.length > 0 && (
        <section>
          <h2 className="section-title">Recently viewed</h2>

          <ul className="recent-list">
            {recentlyViewed.map((vendor) => (
              <li key={vendor.id}>
                <Link to={`/vendor/${vendor.id}`}>
                  {vendor.name}
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <h2 className="section-title">Choose a vendor</h2>

      <div className="vendor-grid">
        {vendors.map((vendor) => (
          <VendorCard key={vendor.id} vendor={vendor} />
        ))}
      </div>
    </section>
  )
}

export default HomePage
