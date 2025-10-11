export function createReportsContent() {
  return `
    <div id="reports-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">Laporan</h3>
        <p class="section-description">Generate and view system reports</p>
      </div>
      
      <div class="reports-grid">
        <div class="report-card">
          <div class="report-header">
            <h4>KIR Summary Report</h4>
            <span class="report-icon">📊</span>
          </div>
          <p class="report-description">Overview of all KIR records and statistics</p>
          <button class="btn btn-primary">Generate Report</button>
        </div>
        <div class="report-card">
          <div class="report-header">
            <h4>User Activity Report</h4>
            <span class="report-icon">👥</span>
          </div>
          <p class="report-description">User login and activity statistics</p>
          <button class="btn btn-primary">Generate Report</button>
        </div>
        <div class="report-card">
          <div class="report-header">
            <h4>System Health Report</h4>
            <span class="report-icon">💚</span>
          </div>
          <p class="report-description">System performance and health metrics</p>
          <button class="btn btn-primary">Generate Report</button>
        </div>
      </div>
    </div>
  `;
}