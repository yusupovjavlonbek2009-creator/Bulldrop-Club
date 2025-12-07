import { useState } from 'react'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div className="logo">
            <h1>BULLDROP</h1>
            <span className="logo-subtitle">CLUB</span>
          </div>
          
          <nav className={`nav ${isMenuOpen ? 'active' : ''}`}>
            <a href="#cases">Keyslar</a>
            <a href="#games">O'yinlar</a>
            <a href="#bullpass">Bullpass</a>
            <a href="#leaderboard">Reit</a>
          </nav>

          <div className="header-actions">
            <button className="btn btn-secondary">Kirish</button>
            <div className="balance">
              <span className="bitcoin">₿</span>
              <span className="amount">0.00</span>
            </div>
            <button className="btn btn-primary">+ To'ldirish</button>
          </div>

          <button 
            className={`hamburger ${isMenuOpen ? 'active' : ''}`}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
