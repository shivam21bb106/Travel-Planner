import { Link, useParams } from 'react-router-dom'
import { Artwork, Grid, Missing, Save } from '../TravelComponents'
import DestinationGallery from '../DestinationGallery'
import { destinations, money } from '../travel'

export default function Details() {
  const { id } = useParams()
  const place = destinations.find(item => item.id === id)
  if (!place) return <Missing />

  const similar = destinations.filter(item => item.id !== id && item.type === place.type).slice(0, 3)
  return <article className="page details">
    <header className="destination-heading">
      <Link className="destination-back" to="/explore">Back to Explore</Link>
      <p className="eyebrow">{place.state} &middot; {place.type}</p>
      <h1>{place.name}</h1>
    </header>
    <Artwork key={id} place={place} />
    <div className="detail-body">
      <p className="destination-intro">{place.description}</p>
      <Save place={place} />
      <dl className="facts">
        <div><dt>Estimated budget</dt><dd>{money(place.budget)} <span>per person</span></dd></div>
        <div><dt>Trip duration</dt><dd>{place.minDays}&ndash;{place.maxDays} days</dd></div>
        <div><dt>Best months</dt><dd>{place.bestMonths.join(', ')}</dd></div>
        <div><dt>Travel companions</dt><dd>{place.travelWith.join(', ')}</dd></div>
      </dl>
      <p className="destination-note">Illustrative estimates may exclude transportation from your origin.</p>
      {place.funFact && <aside className="destination-fact">
        <h2>Fun fact</h2>
        <p>{place.funFact}</p>
      </aside>}
      <section className="destination-section">
        <h2>Top attractions</h2>
        <ul>{place.attractions.map(attraction => <li key={attraction}>{attraction}</li>)}</ul>
      </section>
      <section className="destination-section">
        <h2>Popular activities</h2>
        <ul className="destination-activities">{place.activities.map(activity => <li key={activity}>{activity}</li>)}</ul>
      </section>
      <DestinationGallery key={place.id} place={place} />
      <section className="destination-section">
        <h2>Sample itinerary</h2>
        <ol className="destination-itinerary">
          {Array.from({ length: place.minDays }, (_, index) => {
            const attraction = place.attractions[index]
            const activity = place.activities[(index - place.attractions.length) % place.activities.length]
            return <li key={index}>
              <strong>Day {index + 1}</strong>
              <span>{attraction ? 'Visit ' + attraction : 'Set aside time for ' + activity.toLowerCase() + ' or exploring independently'}.</span>
            </li>
          })}
        </ol>
      </section>
    </div>
    <section className="destination-similar">
      <h2>Similar destinations</h2>
      <Grid places={similar} />
    </section>
  </article>
}
