import imgConference from '../../assets/event-sui-conference.jpg'
import imgHackathon from '../../assets/event-web3-meetup.jpg'
import imgInvestment from '../../assets/event-defi-workshop.jpg'
import imgNFT from '../../assets/event-nft-exhibition.jpg'
import imgGaming from '../../assets/event-gaming-summit.jpg'
import imgWomen from '../../assets/event-women-web3.jpg'

const EventsPage = () => {
  // Featured event data with images
  const events = [
    {
      id: 1,
      title: 'Sui Conference 2025',
      date: '2025-11-12',
      time: '09:00 AM',
      location: 'San Francisco Convention Center',
      capacity: 800,
      rsvps: 642,
      image: imgConference,
      category: 'Conference',
      description: 'The flagship Sui ecosystem conference—builders, researchers, and creators in one place.'
    },
    {
      id: 2,
      title: 'Web3 Hackathon',
      date: '2025-10-08',
      time: '10:00 AM',
      location: 'Downtown Innovation Hub',
      capacity: 300,
      rsvps: 256,
      image: imgHackathon,
      category: 'Hackathon',
      description: '48-hour builder sprint—ship dApps, tooling, and DeFi primitives on Sui.'
    },
    {
      id: 3,
      title: 'DeFi Investment Workshop',
      date: '2025-10-22',
      time: '02:00 PM',
      location: 'Financial District Center',
      capacity: 450,
      rsvps: 387,
      image: imgInvestment,
      category: 'Workshop',
      description: 'Deep-dive sessions with fund managers on risk, liquidity, and yield strategies.'
    },
    {
      id: 4,
      title: 'NFT Exhibition Night',
      date: '2025-12-02',
      time: '06:30 PM',
      location: 'City Art Gallery',
      capacity: 600,
      rsvps: 421,
      image: imgNFT,
      category: 'Art & NFTs',
      description: 'Immersive digital art showcase and talks from leading NFT artists.'
    },
    {
      id: 5,
      title: 'Gaming Summit',
      date: '2025-11-28',
      time: '11:00 AM',
      location: 'Esports Arena',
      capacity: 700,
      rsvps: 510,
      image: imgGaming,
      category: 'Gaming',
      description: 'Play, build, and scale on-chain gaming experiences with Sui.'
    },
    {
      id: 6,
      title: 'Women in Web3',
      date: '2025-10-15',
      time: '05:30 PM',
      location: 'Community Hub',
      capacity: 350,
      rsvps: 298,
      image: imgWomen,
      category: 'Community',
      description: 'Stories and sessions empowering the next generation of women builders.'
    }
  ]

  return (
    <div className="page-container">
      <div className="page-header">
        <div className="container">
          <h1>Upcoming Events</h1>
          <p>Discover, RSVP, and attend the best web3 events around you</p>
          <button className="btn btn-primary btn-large glow">Create Event</button>
        </div>
      </div>

      <div className="container">
        <div className="events-grid">
          {events.map(event => (
            <div key={event.id} className="event-card">
              <div className="event-media">
                <img src={event.image} alt={event.title} className="media-img" />
                <div className="media-overlay" />
                <div className="event-category chip chip-dark">{event.category}</div>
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
