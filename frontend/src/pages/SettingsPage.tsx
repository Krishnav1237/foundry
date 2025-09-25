
const SettingsPage = () => {
  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Settings</h1>
        <p>Manage your account and application preferences</p>
      </div>

      <div className="container">
        <div className="settings-sections">
          
          {/* Profile Settings */}
          <div className="settings-section">
            <h2>Profile Settings</h2>
            <div className="settings-card">
              <div className="setting-item">
                <label htmlFor="username">Username</label>
                <input type="text" id="username" defaultValue="crypto_enthusiast" />
              </div>
              <div className="setting-item">
                <label htmlFor="email">Email Address</label>
                <input type="email" id="email" defaultValue="user@example.com" />
              </div>
              <div className="setting-item">
                <label htmlFor="bio">Bio</label>
                <textarea id="bio" rows={3} defaultValue="Passionate about Web3 and decentralized events"></textarea>
              </div>
              <button className="btn btn-primary">Save Profile</button>
            </div>
          </div>

          {/* Wallet Settings */}
          <div className="settings-section">
            <h2>Wallet & Blockchain</h2>
            <div className="settings-card">
              <div className="setting-item">
                <label>Connected Wallet</label>
                <div className="wallet-info">
                  <span className="wallet-address">0x742d...5f8a</span>
                  <button className="btn btn-sm btn-outline">Disconnect</button>
                </div>
              </div>
              <div className="setting-item">
                <label>Network</label>
                <select defaultValue="testnet">
                  <option value="mainnet">Sui Mainnet</option>
                  <option value="testnet">Sui Testnet</option>
                  <option value="devnet">Sui Devnet</option>
                </select>
              </div>
              <div className="setting-item">
                <label>Package ID</label>
                <input type="text" placeholder="Enter your deployed package ID" />
              </div>
              <div className="setting-item">
                <label>Registry ID</label>
                <input type="text" placeholder="Enter registry object ID" />
              </div>
              <button className="btn btn-primary">Update Blockchain Settings</button>
            </div>
          </div>

          {/* Notification Settings */}
          <div className="settings-section">
            <h2>Notifications</h2>
            <div className="settings-card">
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>Email notifications for new events</label>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>RSVP confirmations</label>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>Event reminders</label>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>Reputation updates</label>
                  <input type="checkbox" />
                </div>
              </div>
            </div>
          </div>

          {/* Privacy Settings */}
          <div className="settings-section">
            <h2>Privacy & Security</h2>
            <div className="settings-card">
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>Make attendance history public</label>
                  <input type="checkbox" />
                </div>
              </div>
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>Show reputation score publicly</label>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
              <div className="setting-item">
                <div className="toggle-setting">
                  <label>Allow event organizers to contact me</label>
                  <input type="checkbox" defaultChecked />
                </div>
              </div>
            </div>
          </div>

          {/* App Preferences */}
          <div className="settings-section">
            <h2>App Preferences</h2>
            <div className="settings-card">
              <div className="setting-item">
                <label>Theme</label>
                <select defaultValue="auto">
                  <option value="light">Light</option>
                  <option value="dark">Dark</option>
                  <option value="auto">Auto (System)</option>
                </select>
              </div>
              <div className="setting-item">
                <label>Language</label>
                <select defaultValue="en">
                  <option value="en">English</option>
                  <option value="es">Spanish</option>
                  <option value="fr">French</option>
                  <option value="de">German</option>
                </select>
              </div>
              <div className="setting-item">
                <label>Time Zone</label>
                <select defaultValue="PST">
                  <option value="PST">Pacific Standard Time</option>
                  <option value="EST">Eastern Standard Time</option>
                  <option value="UTC">UTC</option>
                  <option value="CET">Central European Time</option>
                </select>
              </div>
            </div>
          </div>

          {/* Data & Storage */}
          <div className="settings-section">
            <h2>Data & Storage</h2>
            <div className="settings-card">
              <div className="data-actions">
                <div className="data-action">
                  <div className="data-info">
                    <h4>Export Data</h4>
                    <p>Download a copy of your event and attendance data</p>
                  </div>
                  <button className="btn btn-secondary">Export</button>
                </div>
                <div className="data-action">
                  <div className="data-info">
                    <h4>Clear Cache</h4>
                    <p>Clear locally stored data to free up space</p>
                  </div>
                  <button className="btn btn-outline">Clear Cache</button>
                </div>
                <div className="data-action danger">
                  <div className="data-info">
                    <h4>Delete Account</h4>
                    <p>Permanently delete your account and all associated data</p>
                  </div>
                  <button className="btn btn-danger">Delete Account</button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  )
}

export default SettingsPage
