
import { useEffect, useState } from 'react'
import { useAuth } from './useAuth.js'
import { subscribeToRecentVendors } from '../services/recent.js'

export function useRecentVendors() {
  const { user } = useAuth()

  const [recentlyViewed, setRecentlyViewed] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!user) {
      setRecentlyViewed([])
      setLoading(false)
      return
    }

    setLoading(true)
    setError(null)

    const unsubscribe = subscribeToRecentVendors(
      user.uid,
      (data) => {
        setRecentlyViewed(data)
        setLoading(false)
      },
      (err) => {
        setError(err.message)
        setLoading(false)
      },
    )

    return unsubscribe
  }, [user])

  return { recentlyViewed, loading, error }
}
