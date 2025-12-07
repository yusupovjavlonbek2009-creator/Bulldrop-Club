import './CaseShowcase.css'

function CaseShowcase() {
  const caseCategories = [
    {
      title: 'The Way of the Samurai',
      cases: [
        { name: 'The Silent Master', price: '19', rarity: 'common', emoji: '🗻' },
        { name: 'Spiritual broth', price: '39', rarity: 'rare', emoji: '🍚' },
        { name: 'Secrets of the Geisha', price: '59', rarity: 'epic', emoji: '👘' },
        { name: 'The Legend of Koi', price: '99', rarity: 'legendary', emoji: '🐟' },
        { name: 'Torii Gate', price: '199', rarity: 'legendary', emoji: '⛩️' },
        { name: 'Yin and Yang', price: '399', rarity: 'legendary', emoji: '☯️' }
      ]
    },
    {
      title: 'Bepul keyslar',
      cases: [
        { name: 'Telegram', price: '0', rarity: 'free', emoji: '📱' },
        { name: 'VK', price: '0', rarity: 'free', emoji: '👥' }
      ]
    },
    {
      title: 'Legends of Cinema',
      cases: [
        { name: 'Tyler Durden', price: '15', rarity: 'common', discount: '-50%', emoji: '🎬' },
        { name: 'Ryan Gosling', price: '35', rarity: 'rare', discount: '-50%', emoji: '🍿' },
        { name: 'Captain Jack Sparrow', price: '55', rarity: 'epic', discount: '-50%', emoji: '⚓' },
        { name: 'John Wick', price: '95', rarity: 'legendary', discount: '-50%', emoji: '🔫' }
      ]
    },
    {
      title: 'Kings of the Road',
      cases: [
        { name: 'BMW M3', price: '1000', rarity: 'legendary', emoji: '🏎️' },
        { name: 'Cybertruck', price: '1500', rarity: 'legendary', emoji: '🚗' },
        { name: 'Ferrari', price: '4000', rarity: 'legendary', emoji: '🏁' },
        { name: 'Lamborghini', price: '5000', rarity: 'legendary', emoji: '⚡' }
      ]
    }
  ]

  return (
    <section id="cases" className="case-showcase section">
      <div className="container">
        <div className="section-title">
          <h2>📦 Barcha Keyslar</h2>
          <p>Minimal narxdan boshlab, qadriyatli skinlargacha</p>
        </div>

        {caseCategories.map((category, catIdx) => (
          <div key={catIdx} className="case-category">
            <h3 className="category-title">{category.title}</h3>
            <div className="grid grid-6">
              {category.cases.map((caseItem, idx) => (
                <div key={idx} className={`case-item rarity-${caseItem.rarity}`}>
                  {caseItem.discount && <span className="discount-badge">{caseItem.discount}</span>}
                  <div className="case-emoji">{caseItem.emoji}</div>
                  <h4>{caseItem.name}</h4>
                  <div className="case-price-tag">
                    <span className="bitcoin">฿</span>
                    <span className="amount">{caseItem.price}</span>
                  </div>
                  <button className="btn btn-primary btn-sm">Ochish</button>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default CaseShowcase