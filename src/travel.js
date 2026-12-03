import destinations from './destinations.json' with { type: 'json' }

export { destinations }
export const moods = ['Adventure', 'Chill', 'Party', 'Nature', 'Romantic', 'Culture', 'Spiritual', 'Wildlife']
export const types = ['Mountains', 'Beaches', 'Cities', 'Forests', 'Deserts', 'Islands', 'Heritage']
export const companions = ['Solo', 'Friends', 'Couple', 'Family']
export const activities = ['Trekking', 'Camping', 'Sightseeing', 'Nightlife', 'Photography', 'Water sports', 'Wildlife safari', 'Shopping', 'Local food', 'Relaxation']
export const months = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
export const durations = { Weekend: [2, 2], '3–5 days': [3, 5], '5–7 days': [5, 7], '7–10 days': [7, 10], '10+ days': [10, Infinity] }
export const money = value => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value)

export function recommendations(preferences, catalog = destinations) {
  const { mood, type, budget, duration, companion, month, activities: selected } = preferences
  const range = durations[duration]
  return catalog.filter(place => !budget || place.budget <= budget).map(place => {
    const matching = (selected || []).filter(activity => place.activities.includes(activity))
    const criteria = [
      [mood, 30, Number(place.moods.includes(mood)), 'matches your ' + mood?.toLowerCase() + ' vibe'],
      [type, 15, Number(place.type === type), 'offers the setting you picked'],
      [budget, 15, budget ? Math.min(1, budget / (place.budget * 1.15)) : 0, 'fits your ' + money(budget) + ' budget'],
      [range, 10, Number(Boolean(range && range[0] <= place.maxDays && range[1] >= place.minDays)), 'works for your trip length'],
      [companion, 10, Number(place.travelWith.includes(companion)), 'suits your travel group'],
      [month && month !== 'Anytime', 10, Number(place.bestMonths.includes(month)), 'is in season in ' + month],
      [selected?.length, 10, selected?.length ? matching.length / selected.length : 0, 'offers ' + matching.join(', ').toLowerCase()],
    ].filter(([enabled]) => enabled)
    const weight = criteria.reduce((total, [, points]) => total + points, 0)
    const score = weight ? Math.round(100 * criteria.reduce((total, [, points, match]) => total + points * match, 0) / weight) : null
    const reasons = criteria.filter(([, , match]) => match > 0).map(([, , , reason]) => reason)
    return { ...place, score, explanation: reasons.length ? place.name + ' ' + reasons.join(', ') + '.' : 'Explore the destination to see if it suits your plans.' }
  }).sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)).slice(0, 6)
}

export function personality({ mood, type }) {
  const byMood = { Adventure: 'Mountain Maverick', Chill: 'Beach Bum', Nature: 'Wild Wanderer', Wildlife: 'Wild Wanderer', Culture: 'Culture Collector', Romantic: 'Sunset Chaser', Party: 'Party Nomad', Spiritual: 'Peace Seeker' }
  return type === 'Cities' && mood === 'Chill' ? 'Urban Explorer' : byMood[mood] || 'Curious Explorer'
}

export const moodIcons = ['⛰', '☀', '✷', '❋', '♡', '✦', '☾', '✿']
