// User Management Component
export function createUserManagementContent() {
  return `
    <div id="user-management-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">User Management</h3>
        <button class="btn btn-primary" id="addUserBtn">
          <span class="btn-icon">➕</span>
          Add User
        </button>
      </div>
      
      <div class="table-container">
        <table class="data-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Email</th>
              <th>Role</th>
              <th>Status</th>
              <th>Last Login</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody id="usersTableBody">
            <!-- Users will be loaded here -->
          </tbody>
        </table>
      </div>
    </div>
  `;
}