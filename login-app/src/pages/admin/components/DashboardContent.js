// Dashboard Overview Component
export function createDashboardContent() {
  return `
    <div id="dashboard-content" class="content-section active">
      <div class="stats-grid">
        <div class="stat-card">
          <div class="stat-header">
            <h3 class="stat-title">Total Users</h3>
            <span class="stat-icon">👥</span>
          </div>
          <p class="stat-value">1,234</p>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <h3 class="stat-title">Active KIRs</h3>
            <span class="stat-icon">📋</span>
          </div>
          <p class="stat-value">567</p>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <h3 class="stat-title">Pending Reviews</h3>
            <span class="stat-icon">⏳</span>
          </div>
          <p class="stat-value">89</p>
        </div>
        <div class="stat-card">
          <div class="stat-header">
            <h3 class="stat-title">System Health</h3>
            <span class="stat-icon">💚</span>
          </div>
          <p class="stat-value">98%</p>
        </div>
      </div>
      
      <div class="quick-actions">
        <h3 class="section-title">Quick Actions</h3>
        <div class="action-buttons">
          <button class="action-btn" data-section="user-management">
            <span>👥</span>
            Manage Users
          </button>
          <button class="action-btn" data-section="cipta-kir">
            <span>➕</span>
            Create KIR
          </button>
        </div>
      </div>
    </div>
  `;
}