import { BrowserRouter, Route, Routes } from 'react-router-dom'
import SiteShell from './components/SiteShell'
import Home from './pages/Home'
import News from './pages/News'
import NewsCategory from './pages/NewsCategory'
import Signals from './pages/Signals'
import Rates from './pages/Rates'
import Calendar from './pages/Calendar'
import Learn from './pages/Learn'
import Reviews from './pages/Reviews'
import Brokers from './pages/Brokers'
import NotFound from './pages/NotFound'

function App() {
  return (
    <BrowserRouter>
      <SiteShell>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/news" element={<News />} />
          <Route path="/news/:category" element={<NewsCategory />} />
          <Route path="/forex-signals" element={<Signals />} />
          <Route path="/live-rates" element={<Rates />} />
          <Route path="/economic-calendar" element={<Calendar />} />
          <Route path="/learn" element={<Learn />} />
          <Route path="/reviews" element={<Reviews />} />
          <Route path="/brokers" element={<Brokers />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </SiteShell>
    </BrowserRouter>
  )
}

export default App
