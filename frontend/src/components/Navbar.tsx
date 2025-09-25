import { Link, useLocation } from 'react-router-dom'
import { ConnectButton } from '@mysten/dapp-kit'

const Navbar = () => {
  const location = useLocation()

  const navItems = [
    { path: '/', label: 'Home', icon: '🏠' },
    { path: '/events', label: 'Events', icon: '🎪' },
    { path: '/attendance', label: 'Attendance', icon: '📊' },
    { path: '/host-dashboard', label: 'Host Dashboard', icon: '🎯' },
    { path: '/user', label: 'User', icon: '🧑' },
    { path: '/admin', label: 'Admin', icon: '🛡️' },
    { path: '/onchain', label: 'On-chain', icon: '🔗' },
    { path: '/settings', label: 'Settings', icon: '⚙️' }
  ]

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-brand">
          <Link to="/" className="brand-link">
            <span className="brand-icon">🎫</span>
            <span className="brand-text">EventChain</span>
          </Link>
        </div>

        <div className="navbar-menu">
          {navItems.map(item => {
            const isActive = location.pathname === item.path ||
                           (item.path !== '/' && location.pathname.startsWith(item.path))

            return (
              <Link
                key={item.path}
                to={item.path}
                className={`navbar-item ${isActive ? 'active' : ''}`}
              >
                <span className="nav-icon">{item.icon}</span>
                <span className="nav-label">{item.label}</span>
              </Link>
            )
          })}
        </div>

        <div className="navbar-actions">
          <ConnectButton />
        </div>
      </div>
    </nav>
  )
}

export default Navbar
