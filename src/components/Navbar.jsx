import { Link } from 'react-router-dom'
import { useState } from 'react'
import './Navbar.css'

function Navbar() {
  const [open, setOpen] = useState(false)

  return (
    <nav className="navbar">

      <button 
        className="hamburger"
        onClick={() => setOpen(!open)}
      >
        ☰
      </button>

      <ul className={`nav-slots ${open ? "open" : ""}`}>
        <li><Link to="/">Etusivu</Link></li>
        <li><Link to="/luontokohteet">Luontokohteet</Link></li>
        <li><Link to="/aktiviteetit">Aktiviteetit</Link></li>
        <li><Link to="/ruoka">Ruoka</Link></li>
        <li><input type="text" placeholder="Haku..." className="nav-haku"/></li>
        <li><button className="nav-login">Kirjaudu</button></li>
      </ul>

    </nav>
  )
}

export default Navbar