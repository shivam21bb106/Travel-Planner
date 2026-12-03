import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import { Grid } from '../TravelComponents'
import { destinations } from '../travel'
import { useTravel } from '../useTravel'

export default function BucketList() {
  const { favorites } = useTravel()
  const places = destinations.filter(place => favorites.includes(place.id))
  return <section className="page"><h1>Your Bucket List</h1>{places.length ? <Grid places={places} /> : <div className="notice"><Heart /><p>Your scrapbook is waiting for its first postcard.</p><Link className="button" to="/explore">Explore Destinations</Link></div>}</section>
}
