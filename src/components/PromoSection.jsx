import './PromoSection.css'

function PromoSection() {
  return (
    <section className="promo-section section">
      <div className="container">
        <div className="promo-grid">
          <div className="promo-card featured">
            <div className="promo-badge">PROMO</div>
            <h3>Loot-bot</h3>
            <p>Xush kelibsiz xayriya chatiga! Hech qanday promo ovlari yo'q — bu yerda ular to'g'ridan-to'g'ri shaxsiy xabaringga tushadi</p>
            <button className="btn btn-gold">Lutga Olg'a!</button>
          </div>

          <div className="promo-card">
            <div className="promo-badge">BULLPASS</div>
            <h3>Samuray Yo'li</h3>
            <p>Soak up the spirit of Ancient Asia and earn the unique Bullpass Champion Medal!</p>
            <button className="btn btn-primary">Yo'lga Chiqish</button>
          </div>

          <div className="promo-card">
            <div className="promo-badge">MINI-O'YINLAR</div>
            <h3>Kuchaytirish</h3>
            <p>Qimmatroq skin xohlaysanmi? O'zingnikini yukla yoki balansni sarfla</p>
            <button className="btn btn-primary">Oldinga!</button>
          </div>
        </div>
      </div>
    </section>
  )
}

export default PromoSection