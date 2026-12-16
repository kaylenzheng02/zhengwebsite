import { Routes, Route, Navigate } from 'react-router-dom'
import Background from './components/Background'
import GlassFilter from './components/GlassFilter'
import Home from './pages/Home'
import Work from './pages/Work'
import Contact from './pages/Contact'
import Resume from './pages/Resume'
import About from './pages/About'

export default function App() {
  return (
    <>
      <GlassFilter />
      <Background />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/work" element={<Work />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/resume" element={<Resume />} />
        <Route path="/about" element={<About />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  )
}
