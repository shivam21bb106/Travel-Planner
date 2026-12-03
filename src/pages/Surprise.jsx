import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion, useReducedMotion } from 'framer-motion'
import { Shuffle } from 'lucide-react'
import { Card } from '../TravelComponents'
import { destinations, money, types } from '../travel'
import { useTravel } from '../useTravel'

export default function Surprise() {
  const { preferences } = useTravel()
  const reduceMotion = useReducedMotion()
  const [target, setTarget] = useState(null)
  const [winner, setWinner] = useState(null)
  const [angle, setAngle] = useState(0)
  const [spinning, setSpinning] = useState(false)
  const eligible = destinations.filter(place => !preferences.budget || place.budget <= preferences.budget)
  const categories = types.filter(type => eligible.some(place => place.type === type))
  function spin() {
    if (spinning || !eligible.length) return
    const chosen = eligible[Math.floor(crypto.getRandomValues(new Uint32Array(1))[0] / 2 ** 32 * eligible.length)]
    const index = categories.indexOf(chosen.type)
    const stop = 360 - (index + 0.5) * 360 / categories.length
    if (reduceMotion) { setWinner(chosen); return }
    setTarget(chosen)
    setWinner(null)
    setSpinning(true)
    setAngle(current => Math.floor(current / 360) * 360 + 1440 + stop)
  }
  return <section className="page roulette"><h1>Surprise Me</h1><p>{preferences.budget ? 'Spinning for destinations up to ' + money(preferences.budget) + '.' : 'A random escape from the India collection.'}</p>
    {!eligible.length ? <p className="notice">No destinations fit your budget. <Link to="/quiz">Edit preferences</Link> to spin.</p> : <>
      <div className="wheel-wrap"><div className="pointer" aria-hidden="true">▼</div><motion.div className="wheel" animate={{ rotate: angle }} transition={{ duration: 1.65, ease: 'easeOut' }} onAnimationComplete={() => { if (spinning && target) { setWinner(target); setSpinning(false) } }}>
        {categories.map((type, index) => <span key={type} style={{ transform: 'rotate(' + ((index + 0.5) * 360 / categories.length) + 'deg) translateY(-104px)' }}>{type}</span>)}
      </motion.div></div>
      <button className="button" onClick={spin} disabled={spinning}><Shuffle size={18} /> {spinning ? 'Spinning…' : 'Spin the World'}</button>
    </>}
    {winner && <motion.div className="winner" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}><div className="confetti" aria-hidden="true">✦ ✷ ✧ ✹ ✦</div><h2 aria-live="polite">{winner.name} awaits!</h2><Card place={winner} /></motion.div>}
  </section>
}
