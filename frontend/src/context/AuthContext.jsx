import { useEffect, useState } from 'react'
import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from 'firebase/auth'
import { auth } from '../fireBaseConfig'
import AuthContext from './AuthContextValue'

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null)
  const [initializing, setInitializing] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser({
          displayName: currentUser.displayName,
          email: currentUser.email,
          photoURL: currentUser.photoURL,
        })
      }
      setInitializing(false)
    })

    return () => unsubscribe()
  }, [])

  const login = async (email, password) => {
    const response = await fetch('http://localhost:3000/api/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
  })
    const data = await response.json()
    console.log("STATUS:", response.status);
    console.log("DATA:", data);
    if (!response.ok) {
      throw new Error(data.message || 'Login failed')
    }
    setUser(data.user)
    return data
  }

  const signup = async (email, password, fullName) => {
    const response = await fetch('http://localhost:3000/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password, fullName }),
    })

    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Signup failed')
    }
    setUser(data.user)
    return data
  }

  const signInWithGoogle = async () => {
    const provider = new GoogleAuthProvider()
    const result = await signInWithPopup(auth, provider)
    const currentUser = result.user
    const userProfile = {
      displayName: currentUser.displayName,
      email: currentUser.email,
      photoURL: currentUser.photoURL,
    }
    setUser(userProfile)
    return result
  }

  const changePassword = async ({ currentPassword, newPassword }) => {
    if (!user?.email) {
      throw new Error('No authenticated email available.')
    }
    const response = await fetch('http://localhost:3000/api/auth/change-password', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        email: user.email,
        currentPassword,
        newPassword,
      }),
    })
    const data = await response.json()
    if (!response.ok) {
      throw new Error(data.message || 'Password update failed')
    }
    return data
  }

  const logout = async () => {
    await signOut(auth)
    setUser(null)
  }

  return (
    <AuthContext.Provider value={{ user, initializing, login, signup, signInWithGoogle, changePassword, logout }}>
      {children}
    </AuthContext.Provider>
  )
}
