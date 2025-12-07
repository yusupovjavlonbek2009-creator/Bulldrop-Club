import './MiniGames.css'

function MiniGames() {
  const games = [
    { name: 'Shartnomalar', icon: '🤝', desc: 'Trade your skins' },
    { name: 'Kuchaytirish', icon: '⬆️', desc: 'Upgrade skins' },
    { name: 'Sapyor', icon: '💣', desc: 'Minesweeper' },
    { name: 'Ruletka', icon: '🎡', desc: 'Roulette' },
    { name: 'Krash', icon: '💥', desc: 'Crash' },
    { name: 'Narvon', icon: '🎲', desc: 'Dice' },
    { name: 'Minora', icon: '⛏️', desc: 'Mining' },
    { name: "G'ildirak", icon: '🎰', desc: 'Wheel' }
  ]

  return (
    <section id="games" className="mini-games section">
      <div className="container">
        <div className="section-title">
          <h2>Mini O'yinlar</h2>
          <p>Oziq qo'shimchani yutib ol va katta pul kazaning!</p>
        </div>

        <div className="grid grid-4">
          {games.map((game, idx) => (
            <div key={idx} className="game-card card">
              <div className="game-icon">{game.icon}</div>
              <h3>{game.name}</h3>
              <p>{game.desc}</p>
              <button className="btn btn-primary">O'yin</button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default MiniGames