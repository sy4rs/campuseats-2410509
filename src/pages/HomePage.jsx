
import { useState } from 'react'
import { Link } from 'react-router'
import { useVendors } from '../hooks/useVendors.js'
import { useRecentVendors } from '../hooks/useRecentVendors.js'
import { useAuth } from '../hooks/useAuth.js'
import { clearRecentVendors } from '../services/recent.js'
import VendorCard from '../components/VendorCard.jsx'
import { Loading, ErrorMessage } from '../components/Status.jsx'

// Displays all vendors and the signed-in user's recently viewed vendors.
function HomePage() {
  const { vendors, loading, error, reload } = useVendors()
  const { user } = useAuth()

  const {
    recentlyViewed,
    loading: recentLoading,
    error: recentError,
  } = useRecentVendors()

  const [clearing, setClearing] = useState(false)
  const [clearError, setClearError] = useState('')

  async function handleClearHistory() {
    if (!user || !window.confirm('Clear your recently viewed vendors?')) {
      return
    }

    try {
      setClearing(true)
      setClearError('')
      await clearRecentVendors(user.uid)
    } catch (err) {
      console.error('Could not clear recently viewed vendors:', err)
      setClearError('Could not clear your recently viewed vendors. Please try again.')
    } finally {
      setClearing(false)
    }
  }

  if (loading) return <Loading />
  if (error) return <ErrorMessage message={error} onRetry={reload} />

  return (
    <section>
      {/* WEEK 6 PERSONAL FEATURE: RECENTLY VIEWED IN FIRESTORE */}
      {!recentLoading && !recentError && recentlyViewed.length > 0 && (
        <section>
          <div className="recent-header">
            <h2 className="section-title">Recently viewed</h2>

            <button
              type="button"
              onClick={handleClearHistory}
              disabled={clearing}
            >
              {clearing ? 'Clearing...' : 'Clear history'}
            </button>
          </div>

          {clearError && <p role="alert">{clearError}</p>}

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
