import { useEffect, useState } from 'react'
import { getCommonsPhotos, localPhotoCredits } from './commonsPhotos'

function CommonsPhoto({ photo }) {
  const [failed, setFailed] = useState(false)
  return <figure className="gallery-photo">
    <a href={photo.source} target="_blank" rel="noreferrer">
      {failed ? 'View photo on Wikimedia Commons' : <img src={photo.src} alt={photo.title} loading="lazy" onError={() => setFailed(true)} />}
    </a>
    <figcaption><a href={photo.source} target="_blank" rel="noreferrer">{photo.title}</a>
      <small>{photo.credit} · <a href={photo.licenseUrl} target="_blank" rel="noreferrer">{photo.license}</a></small>
    </figcaption>
  </figure>
}

export default function DestinationGallery({ place }) {
  const [photos, setPhotos] = useState([])
  const [status, setStatus] = useState('loading')

  useEffect(() => {
    const controller = new AbortController()
    const signal = AbortSignal.any([controller.signal, AbortSignal.timeout(10000)])
    getCommonsPhotos(place, signal).then(results => {
      if (controller.signal.aborted) return
      setPhotos(results)
      setStatus(results.length ? 'ready' : 'empty')
    }).catch(() => {
      if (!controller.signal.aborted) setStatus('unavailable')
    })
    return () => controller.abort()
  }, [place])

  return <section aria-label="Destination photo gallery">
    <h2>Photo gallery</h2>
    <div role="status">
      {status === 'loading' && <p>Looking for more photos on Wikimedia Commons…</p>}
      {status === 'empty' && <p>No additional photos matched this destination.</p>}
      {status === 'unavailable' && <p>Additional photos are temporarily unavailable.</p>}
    </div>
    <div className="card-grid">
      {(place.gallery || []).map((src, index) => <figure className="gallery-photo" key={src}>
        <img src={src} alt={place.name + ' photo ' + (index + 1)} loading="lazy" />
        <figcaption>{localPhotoCredits[place.id] && <> <a href={localPhotoCredits[place.id].source} target="_blank" rel="noreferrer">{localPhotoCredits[place.id].credit}</a> ? <a href={localPhotoCredits[place.id].licenseUrl || "https://creativecommons.org/licenses/by-sa/4.0/"} target="_blank" rel="noreferrer">{localPhotoCredits[place.id].license || "CC BY-SA 4.0"}</a></>}</figcaption>
      </figure>)}
      {photos.map(photo => <CommonsPhoto key={photo.id} photo={photo} />)}
    </div>
  </section>
}
