import { Routes, Route } from 'react-router-dom'
import Navbar from './components/layout/Navbar'
import Footer from './components/layout/Footer'
import ScrollToTop from './components/layout/ScrollToTop'
import WhatsAppFloat from './components/ui/WhatsAppFloat'
import { EnquiryProvider } from './components/ui/Enquiry'

import Home from './pages/Home'
import About from './pages/About'
import SportsPrograms from './pages/SportsPrograms'
import SportDetail from './pages/SportDetail'
import CoachingTeam from './pages/CoachingTeam'
import BatchTimings from './pages/BatchTimings'
import Facilities from './pages/Facilities'
import Gallery from './pages/Gallery'
import Achievements from './pages/Achievements'
import NewsEvents from './pages/NewsEvents'
import FAQs from './pages/FAQs'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
  return (
    <EnquiryProvider>
      <ScrollToTop />
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/sports" element={<SportsPrograms />} />
          <Route path="/sports/:slug" element={<SportDetail />} />
          <Route path="/coaches" element={<CoachingTeam />} />
          <Route path="/timings" element={<BatchTimings />} />
          <Route path="/facilities" element={<Facilities />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/achievements" element={<Achievements />} />
          <Route path="/news" element={<NewsEvents />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <Footer />
      <WhatsAppFloat />
    </EnquiryProvider>
  )
}
