import { useEffect, useState } from 'react'

import { TravelContext } from './useTravel'

function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? initialValue
    } catch {
      return initialValue
    }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* Keep the current session usable. */ }
  }, [key, value])
  return [value, setValue]
}

export function TravelProvider({ children }) {
  const [preferences, setPreferences] = useLocalStorage('tripvibe-preferences', {})
  const [favorites, setFavorites] = useLocalStorage('tripvibe-favorites', [])
  const toggleFavorite = id => setFavorites(current => current.includes(id) ? current.filter(item => item !== id) : [...current, id])
  return <TravelContext.Provider value={{ preferences, setPreferences, favorites, toggleFavorite }}>{children}</TravelContext.Provider>
}
