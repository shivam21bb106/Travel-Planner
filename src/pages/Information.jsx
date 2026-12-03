import { Link } from 'react-router-dom'

export function PrivacyPolicy() {
  return <article className="page information-page">
    <h1>Privacy Policy</h1>
    <section>
      <h2>What TripVibe saves</h2>
      <p>TripVibe saves your quiz answers, travel preferences, and Bucket List in this browser using local storage. The app uses that information to restore your choices and personalize recommendations. TripVibe has no account system or server-side profile.</p>
    </section>
    <section>
      <h2>Image and font providers</h2>
      <p>Destination pages and cards can request photos from Wikimedia Commons using destination and attraction names. The app also requests fonts from Google Fonts. These providers receive standard connection information, such as your IP address, when your browser makes a request. TripVibe keeps your quiz answers and Bucket List out of those requests.</p>
      <p><a href="https://foundation.wikimedia.org/wiki/Policy:Privacy_policy">Wikimedia Foundation Privacy Policy</a> · <a href="https://policies.google.com/privacy">Google Privacy Policy</a></p>
    </section>
    <section>
      <h2>How to clear your choices</h2>
      <p>Clear this site's data in your browser settings to reset your saved preferences and Bucket List. You can also remove individual destinations from your <Link to="/bucket-list">Bucket List</Link>.</p>
    </section>
  </article>
}

export function Disclaimer() {
  return <article className="page information-page">
    <h1>Disclaimer</h1>
    <section>
      <h2>Travel planning information</h2>
      <p>TripVibe is a destination discovery tool. Budgets are illustrative per-person estimates and may exclude transport from your starting point. Suggested months, trip lengths, attractions, and sample itineraries are general guidance. Check current costs, opening hours, access requirements, and local conditions directly before booking or traveling.</p>
    </section>
    <section>
      <h2>Recommendations</h2>
      <p>Match scores reflect how closely a destination's catalog attributes fit your preferences. TripVibe's popup suggestions rotate through the destination catalog.</p>
    </section>
    <section>
      <h2>Destination photos</h2>
      <p>Photo credit links point to the source and licensing information. Illustration fallbacks represent a destination category.</p>
    </section>
  </article>
}
