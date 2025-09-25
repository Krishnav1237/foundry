
const EventsPage = () => {
  // Dummy event data
  const events = [
    {
      id: 1,
      title: "Tech Conference 2024",
      date: "2024-03-15",
      time: "09:00 AM",
      location: "San Francisco Convention Center",
      capacity: 500,
      rsvps: 342,
      image: "🏢",
      category: "Technology",
      description: "Annual tech conference featuring the latest innovations in blockchain and AI."
    },
    {
      id: 2,
      title: "Web3 Hackathon",
      date: "2024-03-22",
      time: "10:00 AM",
      location: "Downtown Innovation Hub",
      capacity: 200,
      rsvps: 156,
      image: "💻",
      category: "Development",
      description: "48-hour hackathon building the next generation of decentralized applications."
    },
    {
      id: 3,
      title: "Crypto Investment Summit",
      date: "2024-04-05",
      time: "02:00 PM",
      location: "Financial District Center",
      capacity: 300,
      rsvps: 287,
      image: "💰",
      category: "Finance",
      description: "Learn from top crypto investors and fund managers about market trends."
    }
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Upcoming Events</h1>
        <p>Discover and RSVP to exciting events in your area</p>
        <button className="btn btn-primary">Create Event</button>
      </div>

      <div className="container">
        <div className="events-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-image">
                <span className="event-emoji">{event.image}</span>
                <div className="event-category">{event.category}</div>
              </div>

              <div className="event-content">
                <h3 className="event-title">{event.title}</h3>
                <p className="event-description">{event.description}</p>

                <div className="event-details">
                  <div className="event-detail">
                    <span className="icon">📅</span>
                    <span>{event.date}</span>
                  </div>
                  <div className="event-detail">
                    <span className="icon">⏰</span>
                    <span>{event.time}</span>
                  </div>
                  <div className="event-detail">
                    <span className="icon">📍</span>
                    <span>{event.location}</span>
                  </div>
                </div>

                <div className="event-stats">
                  <div className="stat">
                    <span className="stat-number">{event.rsvps}</span>
                    <span className="stat-label">RSVPs</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">{event.capacity}</span>
                    <span className="stat-label">Capacity</span>
                  </div>
                  <div className="stat">
                    <span className="stat-number">{Math.round((event.rsvps / event.capacity) * 100)}%</span>
                    <span className="stat-label">Full</span>
                  </div>
                </div>

                <div className="event-actions">
                  <button className="btn btn-primary">RSVP Now</button>
                  <button className="btn btn-secondary">View Details</button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default EventsPage
