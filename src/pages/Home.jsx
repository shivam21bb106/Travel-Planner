import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Search, Shuffle } from 'lucide-react'
import { Select, Grid } from '../TravelComponents'
import { destinations, durations, money, moods } from '../travel'
import { useTravel } from '../useTravel'
import { moodIcons } from '../travel'

export default function Home() {
  const { preferences, setPreferences } = useTravel()
  const [search, setSearch] = useState({ mood: preferences.mood, budget: preferences.budget, duration: preferences.duration })
  const navigate = useNavigate()
  const set = (key, value) => setSearch(current => ({ ...current, [key]: value }))
  function submit(event) {
    event.preventDefault()
    const next = { ...search, budget: Number(search.budget) || undefined }
    setPreferences(next)
    navigate('/recommendations', { state: { preferences: next } })
  }
  return <>
    <section className="hero">
      <div className="hero-copy">
        <p className="hero-kicker">NO BORDERS. NO RULES.</p>
        <h1>JUST YOU AND<br className="mobile-break" /> THE WORLD.</h1>
        <p>Your next adventure is a vibe away.</p>
        <div className="hero-art">
          <motion.div className="stamp mountain-stamp" animate={{ y: [0, -8, 0] }} transition={{ duration: 5, repeat: Infinity }}><span>HIMALAYAS</span><img src="/illustrations/mountains.svg" alt="" /></motion.div>
          <span className="ticket">TRIPVIBE<br /><b>BOARDING PASS</b></span>
          <motion.img initial={{ opacity: 0, y: 25 }} animate={{ opacity: 1, y: 0 }} className="van" src="/illustrations/camper.svg" alt="Vintage orange camper van with a packed roof rack" />
          <motion.div className="stamp coast-stamp" animate={{ y: [0, 8, 0] }} transition={{ duration: 6, repeat: Infinity }}><span>GOA COAST</span><img src="/illustrations/coast.svg" alt="" /></motion.div>
          <span aria-hidden="true" className="sparkle">✦</span>
        </div>
      </div>
      <form className="hero-search" onSubmit={submit}>
        <Select label="Travel mood" value={search.mood} values={moods} onChange={value => set('mood', value)} placeholder="Pick a vibe" />
        <label className="field">Budget<select value={search.budget || ''} onChange={event => set('budget', event.target.value)}><option value="">Any budget</option>{[...new Set([5000, 10000, 15000, 25000, 50000, 100000, Number(search.budget)].filter(Boolean))].sort((a, b) => a - b).map(value => <option key={value} value={value}>{money(value)}</option>)}</select></label>
        <Select label="Trip duration" value={search.duration} values={Object.keys(durations)} onChange={value => set('duration', value)} placeholder="How many days?" />
        <button className="button"><Search size={18} /> Find My Escape</button>
      </form>
    </section>
    <section className="section"><h2>Trending Destinations</h2><Grid places={[destinations[0], destinations[1], destinations[3]]} /></section>
    <section className="section vibe-section"><h2>What’s Your Travel Vibe?</h2><div className="vibe-grid">{moods.map((mood, index) => <Link key={mood} to="/quiz" state={{ mood }}><span aria-hidden="true">{moodIcons[index]}</span>{mood}</Link>)}</div></section>
    <section className="section"><h2>How It Works</h2><ol className="steps"><li>Tell us how you like to travel.</li><li>Get six destinations ranked by your preferences.</li><li>Save your favorites and plan your escape.</li></ol></section>
    <section className="section"><h2>Hidden Gems of India</h2><Grid places={destinations.filter(place => ['orchha', 'majuli', 'ziro'].includes(place.id))} /></section>
    <section className="section spontaneous"><div><h2>Feeling Spontaneous?</h2><p>Let the wheel pick your next escape.</p></div><Link className="button" to="/surprise"><Shuffle size={18} /> Surprise Me</Link></section>
  </>
}
