import './Hero.css'

function Hero() {
  return (
    <section className="hero">
      <div className="container">
        <div className="hero-content">
          <div className="hero-text">
            <div className="promo-badge">🎁 PROMO</div>
            <h1>Trikidan Sovg'a</h1>
            <p>Bizning shoxli har bir kishiga TRICKY promokodi bilan sovg'a beradi — to'ldirish uchun bonusni hoziroq oling!</p>
            
            <div className="hero-buttons">
              <button className="btn btn-primary">Sovg'a Oling</button>
              <button className="btn btn-secondary">Keyslar Ochish</button>
            </div>

            <div className="hero-stats">
              <div className="stat">
                <h3>8M+</h3>
                <p>Keyslar Ochildi</p>
              </div>
              <div className="stat">
                <h3>371M+</h3>
                <p>Narvon O'yinlari</p>
              </div>
              <div className="stat">
                <h3>92M+</h3>
                <p>Crash O'yinlari</p>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <div className="case-display">
              <div className="case-card">
                <div className="case-rarity rare">RARE</div>
                <div className="case-icon">📦</div>
                <div className="case-name">The Way of the Samurai</div>
                <div className="case-price">₿ 199</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
