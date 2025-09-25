import heroImg from '../../assets/event-web3-meetup.jpg'
import imgConference from '../../assets/event-sui-conference.jpg'
import imgWorkshop from '../../assets/event-defi-workshop.jpg'
import imgMeetup from '../../assets/event-web3-meetup.jpg'
import imgDeFi from '../../assets/event-defi-workshop.jpg'

const AttendancePage = () => {
  // Dummy attendance data
  const attendanceHistory = [
    {
      id: 1,
      eventTitle: 'Tech Conference 2024',
      date: '2024-02-15',
      status: 'Attended',
      checkInTime: '09:15 AM',
      reward: 'Early Bird NFT',
      reputationEarned: 15
    },
    {
      id: 2,
      eventTitle: 'Blockchain Workshop',
      date: '2024-02-08',
      status: 'Attended',
      checkInTime: '10:30 AM',
      reward: 'Participation Badge',
      reputationEarned: 10
    },
    {
      id: 3,
      eventTitle: 'Web3 Meetup',
      date: '2024-01-25',
      status: 'No-Show',
      checkInTime: '-',
      reward: '-',
      reputationEarned: -5
    },
    {
      id: 4,
      eventTitle: 'DeFi Summit',
      date: '2024-01-18',
      status: 'Attended',
      checkInTime: '02:10 PM',
      reward: 'Speaker NFT',
      reputationEarned: 20
    }
  ]

  const imageForEvent = (title: string) => {
    if (title.includes('Conference')) return imgConference
    if (title.includes('Workshop')) return imgWorkshop
    if (title.includes('Meetup')) return imgMeetup
    if (title.includes('DeFi')) return imgDeFi
    return imgMeetup
  }

  const totalAttended = attendanceHistory.filter(event => event.status === 'Attended').length
  const totalEvents = attendanceHistory.length
  const attendanceRate = Math.round((totalAttended / totalEvents) * 100)
  const totalReputation = attendanceHistory.reduce((sum, event) => sum + event.reputationEarned, 0)

  return (
    <div className="page-container">
      <div
        className="page-header page-header-with-image"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="hero-overlay" />
        <div className="container">
          <h1>My Attendance</h1>
          <p>Track your event history and on-chain reputation growth</p>
        </div>
      </div>

      <div className="container">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">🎯</div>
            <div className="stat-content">
              <div className="stat-number">{attendanceRate}%</div>
              <div className="stat-label">Attendance Rate</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <div className="stat-number">{totalReputation}</div>
              <div className="stat-label">Total Reputation</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-number">{totalAttended}</div>
              <div className="stat-label">Events Attended</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🏆</div>
            <div className="stat-content">
              <div className="stat-number">Silver</div>
              <div className="stat-label">Reputation Tier</div>
            </div>
          </div>
        </div>

        {/* Attendance History */}
        <div className="attendance-section">
          <h2>Attendance History</h2>
          <div className="attendance-table">
            <div className="table-header">
              <div className="header-cell">Event</div>
              <div className="header-cell">Date</div>
              <div className="header-cell">Status</div>
              <div className="header-cell">Check-in Time</div>
              <div className="header-cell">Reward</div>
              <div className="header-cell">Reputation</div>
            </div>

            {attendanceHistory.map(event => (
              <div key={event.id} className="table-row">
                <div className="table-cell">
                  <div className="event-info">
                    <img className="event-thumb" src={imageForEvent(event.eventTitle)} alt={event.eventTitle} />
                    <span className="event-name">{event.eventTitle}</span>
                  </div>
                </div>
                <div className="table-cell">{event.date}</div>
                <div className="table-cell">
                  <span className={`status-badge ${event.status.toLowerCase().replace('-', '')}`}>
                    {event.status}
                  </span>
                </div>
                <div className="table-cell">{event.checkInTime}</div>
                <div className="table-cell">
                  {event.reward !== '-' ? (
                    <span className="reward-badge">{event.reward}</span>
                  ) : (
                    <span className="no-reward">-</span>
                  )}
                </div>
                <div className="table-cell">
                  <span className={`reputation-change ${event.reputationEarned >= 0 ? 'positive' : 'negative'}`}>
                    {event.reputationEarned >= 0 ? '+' : ''}{event.reputationEarned}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reputation Progress */}
        <div className="reputation-section">
          <h2>Reputation Progress</h2>
          <div className="reputation-card">
            <div className="reputation-info">
              <div className="current-tier">
                <span className="tier-badge silver">Silver Tier</span>
                <span className="tier-description">You're doing great! Keep attending events to reach Gold tier.</span>
              </div>
              <div className="progress-bar">
                <div className="progress-fill" style={{width: '65%'}}></div>
              </div>
              <div className="progress-text">65/100 points to Gold Tier</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AttendancePage
