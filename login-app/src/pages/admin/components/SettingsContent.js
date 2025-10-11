export function createSettingsContent() {
  return `
    <div id="settings-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">System Settings</h3>
        <p class="section-description">Configure system preferences and options</p>
      </div>
      
      <div class="settings-grid">
        <div class="setting-card">
          <div class="setting-header">
            <h4>General Settings</h4>
            <span class="setting-icon">⚙️</span>
          </div>
          <div class="setting-options">
            <label class="setting-option">
              <input type="checkbox" checked>
              <span>Enable email notifications</span>
            </label>
            <label class="setting-option">
              <input type="checkbox">
              <span>Auto-backup data</span>
            </label>
            <label class="setting-option">
              <input type="checkbox" checked>
              <span>Enable audit logging</span>
            </label>
          </div>
        </div>
        <div class="setting-card">
          <div class="setting-header">
            <h4>Security Settings</h4>
            <span class="setting-icon">🔒</span>
          </div>
          <div class="setting-options">
            <label class="setting-option">
              <input type="checkbox" checked>
              <span>Require strong passwords</span>
            </label>
            <label class="setting-option">
              <input type="checkbox" checked>
              <span>Enable two-factor authentication</span>
            </label>
            <label class="setting-option">
              <input type="checkbox">
              <span>Auto-logout after inactivity</span>
            </label>
          </div>
        </div>
      </div>
    </div>
  `;
}