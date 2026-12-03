import { useState } from 'react'
import { Grid, Select } from '../TravelComponents'
import { activities, destinations, types } from '../travel'

export default function Explore() {
  const [query, setQuery] = useState('')
  const [type, setType] = useState('')
  const [budget, setBudget] = useState('')
  const [activity, setActivity] = useState('')
  const [sort, setSort] = useState('Featured')
  const places = destinations.filter(place => (place.name + ' ' + place.state).toLowerCase().includes(query.trim().toLowerCase()) && (!type || place.type === type) && (!budget || place.budget <= Number(budget)) && (!activity || place.activities.includes(activity)))
  if (sort === 'Lowest budget') places.sort((a, b) => a.budget - b.budget)
  if (sort === 'Name A–Z') places.sort((a, b) => a.name.localeCompare(b.name))
  return <section className="page"><h1>Explore India</h1><p>Browse {destinations.length} destinations from the Himalayas to the islands.</p>
    <div className="filters">
      <label className="field">Destination or state<input type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Search India" /></label>
      <Select label="Category" values={types} value={type} onChange={setType} />
      <label className="field">Maximum budget<input type="number" min="0" value={budget} onChange={event => setBudget(event.target.value)} placeholder="Any budget" /></label>
      <Select label="Activity" values={activities} value={activity} onChange={setActivity} />
      <label className="field">Sort by<select value={sort} onChange={event => setSort(event.target.value)}><option>Featured</option><option>Lowest budget</option><option>Name A–Z</option></select></label>
      <button className="button paper" onClick={() => { setQuery(''); setType(''); setBudget(''); setActivity(''); setSort('Featured') }}>Clear Filters</button>
    </div>
    <p aria-live="polite">{places.length} destinations</p><Grid places={places} />
  </section>
}
