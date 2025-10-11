export function createSenariKIRContent() {
  return `
    <div id="senarai-kir-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">Senarai KIR</h3>
        <p class="section-description">View and manage all KIR records</p>
      </div>
      
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>KIR ID</th>
              <th>Name</th>
              <th>IC Number</th>
              <th>Status</th>
              <th>Created Date</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="senariKirTableBody">
            <!-- KIRs will be loaded here -->
          </tbody>
        </table>
      </div>
    </div>
  `;
}