
import { useEffect, useState } from 'react'
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  onAuthStateChanged,
  updateProfile,
} from 'firebase/auth'

import { auth } from '../firebase.js'
import { AuthContext } from './auth-context.js'
import {
  ensureUserProfile,
  subscribeToProfile,
} from '../services/users.js'

export function AuthProvider({ children }) {
  // Stores the currently signed-in Firebase user.
  const [user, setUser] = useState(null)

  // Stores the user's Firestore profile, including their role.
  const [profile, setProfile] = useState(null)

  // Wait until Firebase checks authentication and loads the profile.
  const [loading, setLoading] = useState(true)

  const [profileError, setProfileError] = useState(null)

  // Listen for login and logout changes.
  useEffect(() => {
    let unsubscribeProfile = () => {}
    let active = true

    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      unsubscribeProfile()
      unsubscribeProfile = () => {}

      setUser(firebaseUser)
      setProfile(null)
      setProfileError(null)

      if (!firebaseUser) {
        setLoading(false)
        return
      }

      setLoading(true)

      try {
        // Create a student profile if this is the user's first login.
        await ensureUserProfile(firebaseUser)

        if (!active) return

        // Listen for changes to the user's Firestore profile and role.
        unsubscribeProfile = subscribeToProfile(
          firebaseUser.uid,
          (data) => {
            if (!active) return
            setProfile(data)
            setLoading(false)
          },
          (err) => {
            if (!active) return
            setProfileError(err.message)
            setLoading(false)
          },
        )
      } catch (err) {
        if (!active) return
        setProfileError(err.message)
        setLoading(false)
      }
    })

    // Stop listening when the provider unmounts.
    return () => {
      active = false
      unsubscribeAuth()
      unsubscribeProfile()
    }
  }, [])

  // Register a new account with a display name.
  async function register(name, email, password) {
    const credential = await createUserWithEmailAndPassword(
      auth,
      email,
      password
    )

    // Save the user's display name in Firebase Authentication.
    await updateProfile(credential.user, {
      displayName: name,
    })

    // Create the Firestore profile with the student role.
    await ensureUserProfile(credential.user, name)

    setUser(credential.user)
  }

  // Log in using email and password.
  function login(email, password) {
    return signInWithEmailAndPassword(auth, email, password)
  }

  // Log in using a Google account.
  function loginWithGoogle() {
    return signInWithPopup(auth, new GoogleAuthProvider())
  }

  // Log out the current user.
  function logout() {
    return signOut(auth)
  }

  // Make authentication and role data available to the application.
  const value = {
    user,
    profile,
    role: profile?.role ?? null,
    loading,
    profileError,
    register,
    login,
    loginWithGoogle,
    logout,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}
