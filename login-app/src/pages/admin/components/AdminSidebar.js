// Admin Sidebar Component
export function createAdminSidebar(user) {
  return `
    <aside class="sidebar">
      <div class="sidebar-header">
        <div class="admin-profile">
          <div class="profile-picture">
            <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40' viewBox='0 0 40 40'%3E%3Ccircle cx='20' cy='20' r='20' fill='%23e2e8f0'/%3E%3Ccircle cx='20' cy='16' r='6' fill='%236366f1'/%3E%3Cpath d='M8 32c0-6.627 5.373-12 12-12s12 5.373 12 12' fill='%236366f1'/%3E%3C/svg%3E" alt="Admin Profile" />
          </div>
          <h2 class="sidebar-title">Admin Panel</h2>
        </div>
      </div>
      
      <nav class="sidebar-nav">
        <a href="#" class="nav-item active" data-section="dashboard">
          <span class="nav-icon">📊</span>
          Dashboard
        </a>
        <a href="#" class="nav-item" data-section="user-management">
          <span class="nav-icon">👥</span>
          User Management
        </a>
        <a href="#" class="nav-item" data-section="senarai-kir">
          <span class="nav-icon">📋</span>
          Senarai KIR
        </a>
        <a href="#" class="nav-item" data-section="cipta-kir">
          <span class="nav-icon">➕</span>
          Cipta KIR
        </a>
        <a href="#" class="nav-item" data-section="program-kehadiran">
          <span class="nav-icon">📅</span>
          Program & Kehadiran
        </a>
        <a href="#" class="nav-item" data-section="financial-tracking">
            <span class="nav-icon">💰</span>
            Financial Tracking
        </a>
        <a href="#" class="nav-item" data-section="reports">
          <span class="nav-icon">📈</span>
          Laporan
        </a>
        <a href="#" class="nav-item" data-section="settings">
          <span class="nav-icon">⚙️</span>
          Settings
        </a>
        <a href="#" class="nav-item logout-nav-item" id="logoutBtn">
          <span class="nav-icon">🚪</span>
          Logout
        </a>
      </nav>
    </aside>
  `;
}