
const HostDashboardPage = () => {
  // Dummy hosted events data
  const hostedEvents = [
    {
      id: 1,
      title: "Tech Conference 2024",
      date: "2024-03-15",
      status: "Active",
      rsvps: 342,
      capacity: 500,
      checkedIn: 128,
      revenue: 2840,
      image: "🏢"
    },
    {
      id: 2,
      title: "Web3 Workshop",
      date: "2024-03-08",
      status: "Completed",
      rsvps: 85,
      capacity: 100,
      checkedIn: 78,
      revenue: 650,
      image: "💻"
    },
    {
      id: 3,
      title: "Blockchain Meetup",
      date: "2024-02-28",
      status: "Completed",
      rsvps: 156,
      capacity: 200,
      checkedIn: 142,
      revenue: 1250,
      image: "🔗"
    }
  ]

  const totalRevenue = hostedEvents.reduce((sum, event) => sum + event.revenue, 0)
  const totalRSVPs = hostedEvents.reduce((sum, event) => sum + event.rsvps, 0)
  const totalCheckedIn = hostedEvents.reduce((sum, event) => sum + event.checkedIn, 0)
  const avgAttendanceRate = Math.round((totalCheckedIn / totalRSVPs) * 100)

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Host Dashboard</h1>
        <p>Manage your events and track performance</p>
        <button className="btn btn-primary">Create New Event</button>
      </div>

      <div className="container">
        {/* Dashboard Stats */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon">💰</div>
            <div className="stat-content">
              <div className="stat-number">${totalRevenue}</div>
              <div className="stat-label">Total Revenue</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🎫</div>
            <div className="stat-content">
              <div className="stat-number">{totalRSVPs}</div>
              <div className="stat-label">Total RSVPs</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">✅</div>
            <div className="stat-content">
              <div className="stat-number">{totalCheckedIn}</div>
              <div className="stat-label">Total Check-ins</div>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📊</div>
            <div className="stat-content">
              <div className="stat-number">{avgAttendanceRate}%</div>
              <div className="stat-label">Avg Attendance</div>
            </div>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="dashboard-section">
          <h2>Recent Activity</h2>
          <div className="activity-feed">
            <div className="activity-item">
              <div className="activity-icon">🔔</div>
              <div className="activity-content">
                <span className="activity-text">15 new RSVPs for Tech Conference 2024</span>
                <span className="activity-time">2 hours ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">✅</div>
              <div className="activity-content">
                <span className="activity-text">Web3 Workshop completed - 78 attendees checked in</span>
                <span className="activity-time">1 day ago</span>
              </div>
            </div>
            <div className="activity-item">
              <div className="activity-icon">🎉</div>
              <div className="activity-content">
                <span className="activity-text">Blockchain Meetup reached 95% attendance rate</span>
                <span className="activity-time">3 days ago</span>
              </div>
            </div>
          </div>
        </div>

        {/* Hosted Events */}
        <div className="dashboard-section">
          <h2>My Events</h2>
          <div className="events-table">
            <div className="table-header">
              <div className="header-cell">Event</div>
              <div className="header-cell">Date</div>
              <div className="header-cell">Status</div>
              <div className="header-cell">RSVPs</div>
              <div className="header-cell">Check-ins</div>
              <div className="header-cell">Revenue</div>
              <div className="header-cell">Actions</div>
            </div>

            {hostedEvents.map(event => (
              <div key={event.id} className="table-row">
                <div className="table-cell">
                  <div className="event-info">
                    <span className="event-emoji">{event.image}</span>
                    <span className="event-name">{event.title}</span>
                  </div>
                </div>
                <div className="table-cell">{event.date}</div>
                <div className="table-cell">
                  <span className={`status-badge ${event.status.toLowerCase()}`}>
                    {event.status}
                  </span>
                </div>
                <div className="table-cell">
                  <span className="rsvp-count">{event.rsvps}/{event.capacity}</span>
                </div>
                <div className="table-cell">
                  <span className="checkin-count">{event.checkedIn}</span>
                </div>
                <div className="table-cell">
                  <span className="revenue">${event.revenue}</span>
                </div>
                <div className="table-cell">
                  <div className="action-buttons">
                    <button className="btn btn-sm btn-secondary">Edit</button>
                    <button className="btn btn-sm btn-outline">View</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="dashboard-section">
          <h2>Quick Actions</h2>
          <div className="quick-actions">
            <div className="action-card">
              <div className="action-icon">🎪</div>
              <h3>Create Event</h3>
              <p>Set up a new event and start collecting RSVPs</p>
              <button className="btn btn-primary">Create</button>
            </div>
            <div className="action-card">
              <div className="action-icon">📊</div>
              <h3>Analytics</h3>
              <p>View detailed analytics for your events</p>
              <button className="btn btn-secondary">View Analytics</button>
            </div>
            <div className="action-card">
              <div className="action-icon">🎁</div>
              <h3>Manage Rewards</h3>
              <p>Create and distribute NFT rewards</p>
              <button className="btn btn-secondary">Manage</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default HostDashboardPage
