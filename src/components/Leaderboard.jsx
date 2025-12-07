import './Leaderboard.css'

function Leaderboard() {
  const leaders = [
    { rank: 1, username: 'нищук ванючий', amount: '฿ 8,501,504' },
    { rank: 2, username: 'boom1998j', amount: '฿ 5,143,185' },
    { rank: 3, username: 'Zong', amount: '฿ 2,869,944' },
    { rank: 4, username: 'SHAX PUBGM', amount: '฿ 2,491,823' },
    { rank: 5, username: 'Денис Демезов', amount: '฿ 2,215,080' },
    { rank: 6, username: 'shoxruzyakudza', amount: '฿ 2,169,064' },
    { rank: 7, username: 'boburnarziyev82', amount: '฿ 2,055,633' },
    { rank: 8, username: 'Kvinzi', amount: '฿ 1,969,837' },
    { rank: 9, username: 'PupaLupa', amount: '฿ 1,862,958' },
    { rank: 10, username: 'ixauc.01', amount: '฿ 1,807,816' }
  ]

  return (
    <section id="leaderboard" className="leaderboard section">
      <div className="container">
        <div className="section-title">
          <h2>Eng Yaxshi To'lovlar</h2>
          <p>Reit topida bo'lish uchun o'ynagin va yuting!</p>
        </div>

        <div className="leaderboard-table">
          <div className="table-header">
            <div className="col-rank">#</div>
            <div className="col-user">Foydalanuvchi</div>
            <div className="col-amount">To'langan Summa</div>
          </div>
          
          {leaders.map((leader, idx) => (
            <div key={idx} className={`table-row ${idx < 3 ? 'top-' + (idx + 1) : ''}`}>
              <div className="col-rank">
                <span className="rank-badge">{leader.rank}</span>
              </div>
              <div className="col-user">
                <span className="username">{leader.username}</span>
              </div>
              <div className="col-amount">
                <span className="amount">{leader.amount}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Leaderboard