import { createContext, useContext } from 'react'

export const TravelContext = createContext(null)
export const useTravel = () => useContext(TravelContext)
