import heroImg from '../../assets/hero-web3-events.jpg'
import imgConference from '../../assets/event-sui-conference.jpg'
import imgNFT from '../../assets/event-nft-exhibition.jpg'
import imgWomen from '../../assets/event-women-web3.jpg'
import imgDefi from '../../assets/event-defi-workshop.jpg'
import imgGaming from '../../assets/event-gaming-summit.jpg'
import imgMeetup from '../../assets/event-web3-meetup.jpg'

const HomePage = () => {
  return (
    <div className="page-container">
      {/* Hero with background image */}
      <div
        className="hero hero-with-image"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="hero-overlay" />
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Decentralized Events
              <span className="gradient-text"> on Sui</span>
            </h1>
            <p className="hero-subtitle">
              Create, RSVP, and check-in with trustless transparency. Earn on-chain reputation for every event you attend.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary glow">Explore Events</button>
              <button className="btn btn-secondary">How It Works</button>
            </div>
          </div>
          <div className="hero-graphic">
            <div className="floating-card glass">
              <div className="card-header">
                <div className="card-icon">🎟️</div>
                <h3>Tech Conference 2025</h3>
              </div>
              <div className="card-stats">
                <div className="stat">
                  <span className="stat-number">1.2K</span>
                  <span className="stat-label">RSVPs</span>
                </div>
                <div className="stat">
                  <span className="stat-number">96%</span>
                  <span className="stat-label">Attendance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Featured Events Gallery */}
      <section className="section">
        <div className="container">
          <h2 className="section-title">Featured Events</h2>
          <p className="section-subtitle">Discover curated experiences from the web3 community</p>
          <div className="gallery-grid">
            {[
              { img: imgConference, title: 'Sui Conference', tag: 'Conference' },
              { img: imgNFT, title: 'NFT Exhibition', tag: 'Art & NFTs' },
              { img: imgWomen, title: 'Women in Web3', tag: 'Community' },
              { img: imgDefi, title: 'DeFi Workshop', tag: 'Workshop' },
              { img: imgGaming, title: 'Gaming Summit', tag: 'Gaming' },
              { img: imgMeetup, title: 'Web3 Meetup', tag: 'Meetup' },
            ].map((item, i) => (
              <div key={i} className="gallery-card">
                <img src={item.img} alt={item.title} className="gallery-img" />
                <div className="gallery-overlay" />
                <div className="gallery-content">
                  <span className="chip chip-light">{item.tag}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Why valid8</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>On-chain Reputation</h3>
              <p>Build your event reputation with Soulbound Tokens (SBTs) that track attendance history and commitment.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎯</div>
              <h3>Trustless RSVPs</h3>
              <p>Secure, blockchain-based RSVP system with capacity management and duplicate prevention.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Seamless Check-in</h3>
              <p>Organizer-issued passes for instant check-in and verifiable attendance.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
