const HomePage = () => {
  return (
    <div className="page-container">
      <div className="hero">
        <div className="container">
          <div className="hero-content">
            <h1 className="hero-title">
              Decentralized Event Management
              <span className="gradient-text"> on Sui Blockchain</span>
            </h1>
            <p className="hero-subtitle">
              Create events, manage RSVPs, and build reputation with soulbound tokens.
              The future of event management is trustless, transparent, and rewarding.
            </p>
            <div className="hero-buttons">
              <button className="btn btn-primary">Get Started</button>
              <button className="btn btn-secondary">Learn More</button>
            </div>
          </div>
          <div className="hero-graphic">
            <div className="floating-card">
              <div className="card-header">
                <div className="card-icon">🎪</div>
                <h3>Tech Conference 2024</h3>
              </div>
              <div className="card-stats">
                <div className="stat">
                  <span className="stat-number">150</span>
                  <span className="stat-label">RSVPs</span>
                </div>
                <div className="stat">
                  <span className="stat-number">98%</span>
                  <span className="stat-label">Attendance</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section className="features">
        <div className="container">
          <h2 className="section-title">Key Features</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h3>Reputation System</h3>
              <p>Build your event reputation with Soulbound Tokens (SBTs) that track attendance history and commitment.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🎟️</div>
              <h3>RSVP Management</h3>
              <p>Secure, blockchain-based RSVP system with capacity management and duplicate prevention.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">✅</div>
              <h3>Check-in System</h3>
              <p>Organizer-issued passes for seamless check-in and attendance verification.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}

export default HomePage
