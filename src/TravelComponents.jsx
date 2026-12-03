import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Heart } from 'lucide-react'
import { useTravel } from './useTravel'
import { money } from './travel'
import { getCommonsCover, localPhotoCredits } from './commonsPhotos'

export function Select({ label, value = '', values, onChange, placeholder = 'Any' }) {
  return <label className="field">{label}<select value={value} onChange={event => onChange(event.target.value)}>
    <option value="">{placeholder}</option>
    {values.map(item => <option key={item} value={item}>{item}</option>)}
  </select></label>
}

export function Artwork({ place }) {
  const [failedLocal, setFailedLocal] = useState(false)
  const [coverIndex, setCoverIndex] = useState(0)
  const [covers, setCovers] = useState([])
  const ref = useRef(null)
  const local = place.image && !failedLocal
  useEffect(() => {
    if (local) return
    let active = true
    const load = () => getCommonsCover(place).then(photos => {
      if (active) setCovers(photos)
    }, () => {})
    if (typeof IntersectionObserver === 'undefined') {
      load()
      return () => { active = false }
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return
      observer.disconnect()
      load()
    }, { rootMargin: '150px' })
    observer.observe(ref.current)
    return () => { active = false; observer.disconnect() }
  }, [local, place])

  const artwork = place.type === 'Mountains' || place.type === 'Forests' ? 'mountains' : ['Islands', 'Beaches'].includes(place.type) ? 'coast' : 'heritage'
  const photo = !local ? covers[coverIndex] : null
  const credit = local ? localPhotoCredits[place.id] : photo
  return <figure className="place-cover" ref={ref}>
    <img className="place-art" src={local ? place.image : photo?.src || '/illustrations/' + artwork + '.svg'}
      onError={() => { if (local) setFailedLocal(true); else if (photo) setCoverIndex(index => index + 1) }}
      alt={local ? place.name : photo?.title || 'Illustrated ' + artwork + ' postcard'} loading="lazy" />
    {credit && <figcaption className="cover-credit">
      <a href={credit.source} target="_blank" rel="noreferrer" title={credit.credit + ' · ' + (credit.license || 'CC BY-SA 4.0')}>
        Photo credit<span className="sr-only"> by {credit.credit}, {credit.license || 'CC BY-SA 4.0'}</span>
      </a>
    </figcaption>}
  </figure>
}

export function Save({ place }) {
  const { favorites, toggleFavorite } = useTravel()
  const saved = favorites.includes(place.id)
  return <button className="button paper save" type="button" aria-pressed={saved} onClick={() => toggleFavorite(place.id)}>
    <Heart size={17} fill={saved ? 'currentColor' : 'none'} /> {saved ? 'Remove from Bucket List' : 'Save to Bucket List'}
  </button>
}

export function Card({ place }) {
  return <motion.article className="postcard" whileHover={{ y: -4 }}>
    <Artwork place={place} />
    <div className="card-body">
      <div className="card-meta"><span>{place.state}</span>{place.score != null && <strong>{place.score}% match</strong>}</div>
      <h3>{place.name}</h3>
      <p>{money(place.budget)} · {place.minDays}–{place.maxDays} days</p>
      <div className="tags">{place.moods.slice(0, 3).map(mood => <span key={mood}>{mood}</span>)}</div>
      <p>{place.activities.slice(0, 3).join(' · ')}</p>
      {place.explanation && <p>{place.explanation}</p>}
      <div className="actions"><Link className="button" to={'/destinations/' + place.id}>Explore Destination</Link><Save place={place} /></div>
    </div>
  </motion.article>
}

export function Grid({ places, empty = 'No destinations match these filters.' }) {
  return places.length ? <div className="card-grid">{places.map(place => <Card key={place.id} place={place} />)}</div> : <p className="notice">{empty}</p>
}

export function Missing() {
  return <section className="page"><h1>This stop is off the map.</h1><Link className="button" to="/explore">Explore Destinations</Link></section>
}
