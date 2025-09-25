import { Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar'
import HomePage from './pages/HomePage'
import EventsPage from './pages/EventsPage'
import AttendancePage from './pages/AttendancePage'
import HostDashboardPage from './pages/HostDashboardPage'
import SettingsPage from './pages/SettingsPage'
import OnchainDemoPage from './pages/OnchainDemoPage'
import AdminAllowancePage from './pages/AdminAllowancePage'
import UserReputationPage from './pages/UserReputationPage'
import './App.css'

function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/attendance" element={<AttendancePage />} />
          <Route path="/host-dashboard" element={<HostDashboardPage />} />
          <Route path="/settings" element={<SettingsPage />} />
          <Route path="/onchain" element={<OnchainDemoPage />} />
          <Route path="/admin" element={<AdminAllowancePage />} />
          <Route path="/user" element={<UserReputationPage />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
