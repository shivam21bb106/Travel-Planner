import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Compass } from 'lucide-react'
import { Grid, Select } from '../TravelComponents'
import { personality, recommendations, types } from '../travel'
import { useTravel } from '../useTravel'

export default function Results() {
  const { preferences } = useTravel()
  const { state } = useLocation()
  const [type, setType] = useState('')
  const [sort, setSort] = useState('Best match')
  const selected = state?.preferences || preferences
  const places = recommendations(selected).filter(place => !type || place.type === type)
  if (sort === 'Lowest budget') places.sort((a, b) => a.budget - b.budget)
  return <section className="page">
    <p className="eyebrow">Your recommendations</p><h1>THE WORLD IS CALLING!</h1>
    <p>Match percentages reflect the preferences you entered. Budgets are illustrative per-person estimates and may exclude transport from your origin.</p>
    {(state?.quiz || selected.companion) && <aside className="passport"><Compass /><div><p>TRAVEL PERSONALITY</p><h2>{personality(selected)}</h2><p>Your passport to trips that make room for {selected.mood?.toLowerCase() || 'discovery'}.</p></div></aside>}
    <div className="filters"><Select label="Destination type" values={types} value={type} onChange={setType} /><label className="field">Sort by<select value={sort} onChange={event => setSort(event.target.value)}><option>Best match</option><option>Lowest budget</option></select></label><Link to="/quiz" className="button">Edit Preferences</Link></div>
    <Grid places={places} empty={type ? 'No top recommendations in this category. Try a different destination type.' : 'No destinations fit your current budget. Edit your preferences to increase it.'} />
  </section>
}
