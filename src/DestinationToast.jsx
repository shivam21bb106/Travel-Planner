import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Sparkles, X } from 'lucide-react'
import { destinations } from './travel'

function nextIndex(length, previous) {
  const index = Math.floor(Math.random() * (previous === undefined ? length : length - 1))
  return previous !== undefined && index >= previous ? index + 1 : index
}

export default function DestinationToast() {
  const [pick, setPick] = useState(null)
  const [interacting, setInteracting] = useState(false)

  useEffect(() => {
    let timer
    let placeIndex
    function schedule() {
      timer = window.setTimeout(() => {
        if (!document.hidden) {
          placeIndex = nextIndex(destinations.length, placeIndex)
          setPick(destinations[placeIndex])
        }
        schedule()
      }, 15000 + Math.floor(Math.random() * 25001))
    }
    schedule()
    return () => window.clearTimeout(timer)
  }, [])

  useEffect(() => {
    if (!pick || interacting) return
    const timer = window.setTimeout(() => setPick(null), 7500)
    return () => window.clearTimeout(timer)
  }, [pick, interacting])

  function dismiss() {
    setPick(null)
    setInteracting(false)
  }

  return <div className="destination-toast-slot">
    <span className="sr-only" role="status">
      {pick && 'TripVibe recommends ' + pick.name + ', ' + pick.state + '.'}
    </span>
    {pick && <aside className="destination-toast" aria-label="TripVibe recommendation"
      onMouseEnter={() => setInteracting(true)}
      onMouseLeave={event => setInteracting(event.currentTarget.contains(document.activeElement))}
      onFocus={() => setInteracting(true)}
      onBlur={event => setInteracting(event.currentTarget.contains(event.relatedTarget))}>
      <Sparkles size={20} aria-hidden="true" />
      <div>
        <p>TripVibe recommends</p>
        <div><Link to={'/destinations/' + pick.id} onClick={dismiss}>{pick.name}</Link> · {pick.state}</div>
      </div>
      <button type="button" aria-label="Dismiss trip suggestion" onClick={dismiss}><X size={18} aria-hidden="true" /></button>
    </aside>}
  </div>
}
