import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ThemeProvider } from './context/ThemeContext'
import Navbar from './components/Navbar/Navbar'
import Footer from './components/Footer/Footer'
import ThemeSelector from './components/ThemeSelector/ThemeSelector'
import Home from './pages/Home/Home'
import SmartChallan from './pages/SmartChallan/SmartChallan'
import DriveInnovate from './pages/DriveInnovate/DriveInnovate'
import About from './pages/About/About'
import Contact from './pages/Contact/Contact'
import Solutions from './pages/Solutions/Solutions'
import Pricing from './pages/Pricing/Pricing'
import Blog from './pages/Blog/Blog'
import Careers from './pages/Careers/Careers'

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.3 } },
}

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <motion.div key={location.pathname} variants={pageVariants} initial="initial" animate="animate" exit="exit">
        <Routes location={location}>
          <Route path="/" element={<Home />} />
          <Route path="/smartchallan" element={<SmartChallan />} />
          <Route path="/driveinnovate" element={<DriveInnovate />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/solutions" element={<Solutions />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/careers" element={<Careers />} />
        </Routes>
      </motion.div>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <div className="page-wrapper">
          <Navbar />
          <main className="main-content">
            <AnimatedRoutes />
          </main>
          <Footer />
          <ThemeSelector />
        </div>
      </BrowserRouter>
    </ThemeProvider>
  )
}
