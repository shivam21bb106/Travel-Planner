import { useEffect, useState } from 'react'
import { BrowserRouter, Link, NavLink, Route, Routes, useLocation } from 'react-router-dom'
import { motion, MotionConfig } from 'framer-motion'
import { Compass, Menu, Sparkles, X } from 'lucide-react'
import { TravelProvider } from './TravelContext'
import { Missing } from './TravelComponents'
import Home from './pages/Home'
import Quiz from './pages/Quiz'
import Results from './pages/Results'
import Explore from './pages/Explore'
import Details from './pages/Details'
import Surprise from './pages/Surprise'
import BucketList from './pages/BucketList'
import DestinationToast from './DestinationToast'
import { Disclaimer, PrivacyPolicy } from './pages/Information'

const navigation = [['Home', '/'], ['Explore', '/explore'], ['Find My Vibe', '/quiz'], ['Surprise Me', '/surprise'], ['Bucket List', '/bucket-list']]

function Site() {
  const [menu, setMenu] = useState(false)
  const location = useLocation()
  useEffect(() => { window.scrollTo(0, 0) }, [location.pathname])
  return <><header className="site-header"><Link className="logo" to="/" onClick={() => setMenu(false)}><Compass size={26} /> TripVibe</Link>
    <button className="menu-toggle" aria-label={menu ? 'Close menu' : 'Open menu'} aria-expanded={menu} aria-controls="navigation" onClick={() => setMenu(!menu)}>{menu ? <X /> : <Menu />}</button>
    <nav id="navigation" className={menu ? 'open' : ''} aria-label="Main navigation">{navigation.map(([label, path]) => <NavLink key={path} to={path} onClick={() => setMenu(false)}>{label}</NavLink>)}</nav>
  </header><main key={location.pathname}><motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
    <Routes location={location}>
      <Route path="/" element={<Home />} />
      <Route path="/quiz" element={<Quiz />} />
      <Route path="/recommendations" element={<Results />} />
      <Route path="/explore" element={<Explore />} />
      <Route path="/destinations/:id" element={<Details />} />
      <Route path="/surprise" element={<Surprise />} />
      <Route path="/bucket-list" element={<BucketList />} />
      <Route path="/privacy-policy" element={<PrivacyPolicy />} />
      <Route path="/disclaimer" element={<Disclaimer />} />
      <Route path="*" element={<Missing />} />
    </Routes>
  </motion.div></main><footer>
    <Link className="logo" to="/"><Sparkles size={20} /> TripVibe</Link>
    <span>Travel discovery across India</span>
    <nav className="footer-links" aria-label="Footer">
      <Link to="/explore">Explore Destinations</Link>
      <Link to="/privacy-policy">Privacy Policy</Link>
      <Link to="/disclaimer">Disclaimer</Link>
    </nav>
  </footer><DestinationToast /></>
}

export default function TripVibe() {
  return <BrowserRouter><MotionConfig reducedMotion="user"><TravelProvider><Site /></TravelProvider></MotionConfig></BrowserRouter>
}
