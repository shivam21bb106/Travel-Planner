import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { activities, companions, durations, money, months, moods, types } from '../travel'
import { useTravel } from '../useTravel'
import { moodIcons } from '../travel'

const questions = [
  ['mood', 'What’s your vibe?', moods], ['budget', 'What’s your budget?'],
  ['duration', 'How long are you escaping?', Object.keys(durations)], ['companion', 'Who’s coming along?', companions],
  ['type', 'What kind of place do you prefer?', types], ['month', 'When are you traveling?', ['Anytime', ...months]],
  ['activities', 'What activities do you enjoy?', activities],
]

export default function Quiz() {
  const { preferences, setPreferences } = useTravel()
  const { state } = useLocation()
  const [answers, setAnswers] = useState(() => ({ ...preferences, budget: preferences.budget || 20000, ...(state?.mood ? { mood: state.mood } : {}) }))
  const [step, setStep] = useState(0)
  const [error, setError] = useState('')
  const navigate = useNavigate()
  const [key, question, options] = questions[step]
  const selected = answers[key]
  function choose(value) {
    const next = { ...answers, [key]: value }
    setAnswers(next)
    setPreferences(next)
    setError('')
  }
  function advance(event) {
    event.preventDefault()
    if (!selected && key !== 'activities') { setError('Choose an option to continue.'); return }
    if (step < questions.length - 1) { setStep(step + 1); setError(''); return }
    setPreferences(answers)
    navigate('/recommendations', { state: { preferences: answers, quiz: true } })
  }
  return <section className="page quiz">
    <progress value={step + 1} max={questions.length} aria-label="Quiz progress" />
    <p className="eyebrow">Question {step + 1} of {questions.length}</p>
    <form onSubmit={advance}>
      <motion.div key={key} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}>
        <h1>{question}</h1>
        {key === 'budget' ? <label className="budget">Estimated per-person budget <strong>{money(selected)}</strong><input type="range" min="5000" max="100000" step="1000" value={selected} onChange={event => choose(Number(event.target.value))} /><span>{money(5000)} – {money(100000)}</span></label>
          : <div className="options">{options.map((option, index) => {
            const multi = key === 'activities'
            const active = multi ? selected?.includes(option) : selected === option
            const update = () => choose(multi ? active ? selected.filter(item => item !== option) : [...(selected || []), option] : option)
            return <button type="button" className="option" aria-pressed={Boolean(active)} key={option} onClick={update}>{key === 'mood' && <span aria-hidden="true">{moodIcons[index]}</span>}{option}</button>
          })}</div>}
        {key === 'activities' && <p>Choose any number of activities or skip this question.</p>}
      </motion.div>
      {error && <p role="alert">{error}</p>}
      <div className="actions quiz-actions"><button className="button paper" type="button" disabled={!step} onClick={() => { setStep(step - 1); setError('') }}>Back</button><button className="button">{step === questions.length - 1 ? 'Reveal My Destinations' : 'Next'}</button></div>
    </form>
  </section>
}
