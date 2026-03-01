import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import Etusivu from './pages/Etusivu'
import Luontokohteet from './pages/Luontokohteet'
import Aktiviteetit from './pages/Aktiviteetit'
import Ruoka from './pages/Ruoka'
import './App.css'

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Etusivu />} />
        <Route path="/luontokohteet" element={<Luontokohteet />} />
        <Route path="/aktiviteetit" element={<Aktiviteetit />} />
        <Route path="/ruoka" element={<Ruoka />} />
      </Routes>
    </Router>
  )
}

export default App
