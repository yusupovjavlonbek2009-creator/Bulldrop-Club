import './Footer.css'

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>BULLDROP</h4>
            <p>Eng yaxshi gaming platforma Bitcoin bilan o'yin oynash uchun.</p>
            <div className="social-links">
              <a href="#" className="social-btn">📱 Telegram</a>
              <a href="#" className="social-btn">👥 VK</a>
            </div>
          </div>

          <div className="footer-section">
            <h5>Keyslar</h5>
            <ul>
              <li><a href="#">Barcha Keyslar</a></li>
              <li><a href="#">Arzonroq Keyslar</a></li>
              <li><a href="#">Eng Qimmat</a></li>
              <li><a href="#">Yangi Keyslar</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5>O'yinlar</h5>
            <ul>
              <li><a href="#">Shartnomalar</a></li>
              <li><a href="#">Kuchaytirish</a></li>
              <li><a href="#">Ruletka</a></li>
              <li><a href="#">Krash</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5>Haqida</h5>
            <ul>
              <li><a href="#">Foydalanuvchi Shartnomasi</a></li>
              <li><a href="#">Maxfiylik Siyosati</a></li>
              <li><a href="#">AML va KYC</a></li>
              <li><a href="#">Kontaktlar</a></li>
            </ul>
          </div>

          <div className="footer-section">
            <h5>Hamkorlik</h5>
            <p>Biz bilan hamkorlik qiling va daromad oling!</p>
            <button className="btn btn-gold">Hamkor Bo'lish</button>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} BULLDROP.CLUB © barcha huquqlar himoyalangan</p>
          <div className="footer-badges">
            <span className="badge">🔒 Secure</span>
            <span className="badge">✓ Trusted</span>
            <span className="badge">⚡ Fast</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
