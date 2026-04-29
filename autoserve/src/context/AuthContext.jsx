import React, {
  createContext,
  useContext,
  useState
} from 'react'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {

  const [user, setUser] = useState(() => {
    try {
      const saved =
        localStorage.getItem('autoserve_user')

      return saved ? JSON.parse(saved) : null

    } catch (error) {
      return null
    }
  })

  const login = (userData) => {
    localStorage.setItem(
      'autoserve_user',
      JSON.stringify(userData)
    )

    setUser(userData)
  }

  const logout = () => {
    localStorage.removeItem('autoserve_user')
    setUser(null)
  }

  const isAuthenticated = !!user

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  return useContext(AuthContext)
}