export function createProgramKehadiranContent() {
  return `
    <div id="program-kehadiran-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">Program & Kehadiran</h3>
        <p class="section-description">Manage programs and attendance records</p>
      </div>
      
      <!-- Main Program & Kehadiran Overview -->
      <div id="program-kehadiran-overview" class="sub-content-section active">
        <div class="program-kehadiran-grid">
          <div class="program-card">
            <div class="program-header">
              <h4>Program Management</h4>
              <span class="program-icon">📅</span>
            </div>
            <p class="program-description">Create and manage community programs</p>
            <button class="btn btn-primary" id="manage-programs-btn">Manage Programs</button>
          </div>
          <div class="program-card">
            <div class="program-header">
              <h4>Attendance Tracking</h4>
              <span class="program-icon">✅</span>
            </div>
            <p class="program-description">Track participant attendance</p>
            <button class="btn btn-primary" id="view-attendance-btn">View Attendance</button>
          </div>
          <div class="program-card">
            <div class="program-header">
              <h4>Program Reports</h4>
              <span class="program-icon">📊</span>
            </div>
            <p class="program-description">Generate program participation reports</p>
            <button class="btn btn-primary" id="generate-reports-btn">Generate Reports</button>
          </div>
        </div>
      </div>
      
      <!-- Program Management Sub-section -->
      <div id="program-management-content" class="sub-content-section">
        <div class="section-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="back-btn" id="program-management-back-btn">
              <span>⬅️</span>
              Back to Overview
            </button>
            <h3 class="section-title">Program Management</h3>
          </div>
          <p class="section-description">Create, edit, and manage community programs</p>
        </div>
        
        <div class="action-bar">
          <button class="btn btn-secondary" id="create-test-program-btn">
            <span>🧪</span> Create Test Program
          </button>
          <button class="btn btn-primary" id="add-program-btn">
            <span>➕</span> Add New Program
          </button>
        </div>
        
        <div class="table-container">
          <table class="data-table" id="programs-table">
            <thead>
              <tr>
                <th>Program Name</th>
                <th>Description</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Category</th>
                <th>Status</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="programs-table-body">
              <!-- Programs will be loaded here -->
              <tr>
                <td colspan="7" class="loading-text">Loading programs...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- Attendance Tracking Sub-section -->
      <div id="attendance-tracking-content" class="sub-content-section">
        <div class="section-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="back-btn" id="attendance-tracking-back-btn">
              <span>⬅️</span>
              Back to Overview
            </button>
            <h3 class="section-title">Attendance Tracking</h3>
          </div>
          <p class="section-description">Track attendance for all participants</p>
        </div>
        
        <div class="filters-container">
          <div class="filter-group">
            <label for="program-filter">Program:</label>
            <select id="program-filter" class="form-select">
              <option value="">All Programs</option>
              <!-- Programs will be loaded here -->
            </select>
          </div>
          
          <div class="filter-group">
            <label for="attendance-date-filter">Date:</label>
            <input type="date" id="attendance-date-filter" class="form-input">
          </div>
          
          <button class="btn btn-secondary" id="apply-attendance-filters">
            Apply Filters
          </button>
          
          <button class="btn btn-outline" id="reset-attendance-filters">
            Reset
          </button>
        </div>
        
        <div class="table-container">
          <table class="data-table" id="attendance-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>ID</th>
                <th>Type</th>
                <th>Present</th>
                <th>Notes</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody id="attendance-table-body">
              <!-- Attendance records will be loaded here -->
              <tr>
                <td colspan="6" class="loading-text">Loading attendance records...</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
      
      <!-- Program Reports Sub-section -->
      <div id="program-reports-content" class="sub-content-section">
        <div class="section-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="back-btn" id="program-reports-back-btn">
              <span>⬅️</span>
              Back to Overview
            </button>
            <h3 class="section-title">Program Reports</h3>
          </div>
          <p class="section-description">View attendance statistics and reports</p>
        </div>
        
        <div class="reports-grid">
          <div class="report-card">
            <div class="report-header">
              <h4>Attendance Summary</h4>
              <span class="report-icon">📊</span>
            </div>
            <div class="report-content" id="attendance-summary-report">
              <p class="loading-text">Loading attendance summary...</p>
            </div>
          </div>
          
          <div class="report-card">
            <div class="report-header">
              <h4>Top Participants</h4>
              <span class="report-icon">🏆</span>
            </div>
            <div class="report-content" id="top-participants-report">
              <p class="loading-text">Loading top participants...</p>
            </div>
          </div>
          
          <div class="report-card">
            <div class="report-header">
              <h4>Program Participation</h4>
              <span class="report-icon">👥</span>
            </div>
            <div class="report-content" id="program-participation-report">
              <p class="loading-text">Loading program participation data...</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
}