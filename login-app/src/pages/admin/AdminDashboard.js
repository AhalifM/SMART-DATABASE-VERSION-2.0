// Import Firebase Auth Service
import { FirebaseAuthService } from '../../services/frontend/FirebaseAuthService.js';

// Import all separated components
import { createAdminSidebar } from './components/AdminSidebar.js';
import { createDashboardContent } from './components/DashboardContent.js';
import { createUserManagementContent } from './components/UserManagementContent.js';
import { createCiptaKIRContent } from './components/CiptaKIRContent.js';
import { createSenariKIRContent } from './components/SenariKIRContent.js';
import { createProgramKehadiranContent } from './components/ProgramKehadiranContent.js';
import { createReportsContent } from './components/ReportsContent.js';
import { createSettingsContent } from './components/SettingsContent.js';
import { createFinancialTrackingContent } from './components/FinancialTrackingContent.js';

// Import KIR Service
import { KIRService } from '../../services/backend/KIRService.js';

// Main content creation function
export function createAdminMainContent() {
  return `
    <div class="admin-content">
      ${createDashboardContent()}
      ${createUserManagementContent()}
      ${createCiptaKIRContent()}
      ${createSenariKIRContent()}
      ${createProgramKehadiranContent()}
      ${createFinancialTrackingContent()}
      ${createReportsContent()}
      ${createSettingsContent()}
    </div>
  `;
}

// Main dashboard creation function
export function createAdminDashboard(user) {
  const sidebar = createAdminSidebar(user);
  const mainContent = createAdminMainContent();
  
  return `
    <div class="admin-layout">
      <button class="mobile-menu-toggle" id="mobileMenuToggle">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <line x1="3" y1="6" x2="21" y2="6"></line>
          <line x1="3" y1="12" x2="21" y2="12"></line>
          <line x1="3" y1="18" x2="21" y2="18"></line>
        </svg>
      </button>
      ${sidebar}
      
      <main class="main-content">
        <div class="content-header">
          <h1 class="content-title">Admin Dashboard</h1>
          <p class="content-subtitle">Welcome, ${user.name} - Manage users, KIRs, and system operations</p>
        </div>
        
        ${mainContent}
      </main>
    </div>
  `;
}

// User Management functionality
export async function initializeUserManagement() {
  const usersTableBody = document.getElementById('usersTableBody');
  
  // Load users from Firebase
  let users = [];
  try {
    users = await FirebaseAuthService.getAllUsers();
    // Format the data for display
    users = users.map(user => ({
      id: user.id,
      name: user.name || 'Unknown',
      email: user.email || 'No email',
      role: user.role || 'user',
      status: user.status || 'active',
      lastLogin: user.lastLogin ? formatLastLogin(user.lastLogin) : 'Never'
    }));
  } catch (error) {
    console.error('Error loading users:', error);
    // Fallback to mock data if Firebase fails
    users = [
      { id: 1, name: 'Administrator', email: 'admin@example.com', role: 'admin', status: 'active', lastLogin: '2 hours ago' },
      { id: 2, name: 'Regular User', email: 'user@example.com', role: 'user', status: 'active', lastLogin: '1 day ago' },
      { id: 3, name: 'John Smith', email: 'john.smith@example.com', role: 'moderator', status: 'inactive', lastLogin: '1 week ago' },
      { id: 4, name: 'Sarah Johnson', email: 'sarah.johnson@example.com', role: 'user', status: 'pending', lastLogin: 'Never' },
      { id: 5, name: 'Mike Wilson', email: 'mike.wilson@example.com', role: 'user', status: 'active', lastLogin: '3 days ago' }
    ];
    showUserManagementError('Failed to load users from database. Showing sample data.');
  }

  // Helper function to format last login date
  function formatLastLogin(date) {
    if (!date) return 'Never';
    const now = new Date();
    const loginDate = date.toDate ? date.toDate() : new Date(date);
    const diffMs = now - loginDate;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 60) return `${diffMins} minutes ago`;
    if (diffHours < 24) return `${diffHours} hours ago`;
    if (diffDays < 7) return `${diffDays} days ago`;
    return loginDate.toLocaleDateString();
  }

  // Helper function to show error messages
  function showUserManagementError(message) {
    const errorDiv = document.createElement('div');
    errorDiv.className = 'user-management-error';
    errorDiv.style.cssText = 'background: #fee; color: #c53030; padding: 10px; border-radius: 5px; margin-bottom: 15px; border: 1px solid #feb2b2;';
    errorDiv.textContent = message;
    
    const userManagementSection = document.getElementById('users-content');
    if (userManagementSection) {
      userManagementSection.insertBefore(errorDiv, userManagementSection.firstChild);
      setTimeout(() => errorDiv.remove(), 5000);
    }
  }
  
  function renderUsers(filteredUsers = users) {
    if (!usersTableBody) return;
    
    usersTableBody.innerHTML = filteredUsers.map(user => `
      <tr class="user-row">
        <td>
          <div class="user-info">
            <div class="user-avatar">${user.name.charAt(0).toUpperCase()}</div>
            <span class="user-name">${user.name}</span>
          </div>
        </td>
        <td class="user-email">${user.email}</td>
        <td><span class="role-badge ${user.role}">${user.role.charAt(0).toUpperCase() + user.role.slice(1)}</span></td>
        <td><span class="status-badge ${user.status}">${user.status.charAt(0).toUpperCase() + user.status.slice(1)}</span></td>
        <td class="last-login">${user.lastLogin}</td>
        <td>
          <div class="action-menu">
            <button class="action-menu-btn" title="Edit User">✏️</button>
            <button class="action-menu-btn" title="View Details">👁️</button>
            <button class="action-menu-btn danger" title="Delete User">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
    
    // Update table info
    const tableInfo = document.querySelector('.table-info');
    if (tableInfo) {
      const total = filteredUsers.length;
      tableInfo.innerHTML = `<span>Showing <strong>${total}</strong> of <strong>${users.length}</strong> users</span>`;
    }
  }
  
  function filterUsers() {
    const searchTerm = document.getElementById('userSearch').value.toLowerCase();
    const statusFilter = document.getElementById('statusFilter').value;
    
    const filteredUsers = users.filter(user => {
      const matchesSearch = user.name.toLowerCase().includes(searchTerm) || 
                          user.email.toLowerCase().includes(searchTerm);
      const matchesStatus = statusFilter === 'all' || user.status.toLowerCase() === statusFilter.toLowerCase();
      
      return matchesSearch && matchesStatus;
    });
    
    renderUsers(filteredUsers);
  }
  
  // Add event listeners for search and filter
  const searchInput = document.getElementById('userSearch');
  const statusFilterSelect = document.getElementById('statusFilter');
  
  if (searchInput) {
    searchInput.addEventListener('input', filterUsers);
  }
  
  if (statusFilterSelect) {
    statusFilterSelect.addEventListener('change', filterUsers);
  }
  
  // Initialize
  renderUsers();
}

// KIR Management functionality
export function initializeKIRManagement(tableBodyId = 'kirTableBody') {
  const kirTableBody = document.getElementById(tableBodyId);
  
  // State management
  let currentKIRData = [];
  let currentPage = 1;
  let pageSize = 10;
  let totalRecords = 0;
  let currentFilters = {
    search: '',
    status: 'all',
    negeri: 'all',
    nama: '',
    nokp: ''
  };
  
  // Debug state
  let debugState = {
    lastError: null,
    lastParams: null,
    hasNextCursor: false,
    hasPrevCursor: false,
    isDebugVisible: false
  };
  
  async function loadKIRData() {
    try {
      showLoadingState();
      
      const params = {
        search: currentFilters.search,
        status: currentFilters.status === 'all' ? '' : mapStatusToDatabase(currentFilters.status),
        daerah: currentFilters.negeri === 'all' ? '' : currentFilters.negeri,
        pageCursor: null, // For now, we'll implement simple pagination
        pageSize: pageSize
      };
      
      // Store params for debug
      debugState.lastParams = { ...params };
      debugState.lastError = null;
      
      const result = await KIRService.getKIRList(params);
      
      currentKIRData = result.items || [];
      totalRecords = result.items ? result.items.length : 0; // Approximate total for now
      
      renderKIRTable();
      updatePaginationInfo();
      
    } catch (error) {
      console.error('Error loading KIR data:', error);
      debugState.lastError = error.message;
      showErrorState(error.message);
    }
  }
  
  function mapStatusToDatabase(displayStatus) {
    const statusMap = {
      'active': 'ACTIVE',
      'pending': 'PENDING_REVIEW',
      'approved': 'APPROVED',
      'rejected': 'REJECTED',
      'draft': 'DRAFT'
    };
    return statusMap[displayStatus] || displayStatus;
  }
  
  function showLoadingState() {
    if (kirTableBody) {
      kirTableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 40px;">
            <div class="loading-spinner"></div>
            <p>Loading KIR records...</p>
          </td>
        </tr>
      `;
    }
  }
  
  function showErrorState(message) {
    if (kirTableBody) {
      kirTableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 40px; color: #e53e3e;">
            <p>❌ Error loading data: ${message}</p>
            <button onclick="window.kirManagement.loadKIRData()" class="btn btn-primary" style="margin-top: 10px;">
              Retry
            </button>
          </td>
        </tr>
      `;
    }
  }
  
  function renderKIRTable() {
    if (!kirTableBody) return;
    
    if (currentKIRData.length === 0) {
      kirTableBody.innerHTML = `
        <tr>
          <td colspan="8" style="text-align: center; padding: 40px;">
            <p>No KIR records found matching your criteria.</p>
          </td>
        </tr>
      `;
      return;
    }
    
    kirTableBody.innerHTML = currentKIRData.map(kir => `
      <tr class="kir-row" data-kir-id="${kir.id}">
        <td>
          <div class="kir-info">
            <span class="kir-name">${kir.nama || 'N/A'}</span>
            <small class="kir-id">ID: ${kir.id}</small>
          </div>
        </td>
        <td>${kir.nokp || 'N/A'}</td>
        <td>${kir.daerah || 'N/A'}</td>
        <td>${kir.negeri || 'N/A'}</td>
        <td><span class="status-badge ${(kir.status || 'draft').toLowerCase()}">${formatStatus(kir.status)}</span></td>
        <td>${formatDate(kir.createdAt)}</td>
        <td>${formatDate(kir.updatedAt)}</td>
        <td>
          <div class="action-menu">
            <button class="action-menu-btn" title="View Details" onclick="viewKIRDetails('${kir.id}')">👁️</button>
            <button class="action-menu-btn" title="Edit KIR" onclick="editKIR('${kir.id}')">✏️</button>
            <button class="action-menu-btn danger" title="Delete KIR" onclick="deleteKIR('${kir.id}')">🗑️</button>
          </div>
        </td>
      </tr>
    `).join('');
  }
  
  function formatStatus(status) {
    const statusMap = {
      'ACTIVE': 'Active',
      'PENDING_REVIEW': 'Pending',
      'APPROVED': 'Approved',
      'REJECTED': 'Rejected',
      'DRAFT': 'Draft'
    };
    return statusMap[status] || status || 'Draft';
  }
  
  function formatDate(dateString) {
    if (!dateString) return 'N/A';
    try {
      return new Date(dateString).toLocaleDateString('en-MY');
    } catch (error) {
      return 'Invalid Date';
    }
  }
  
  function updatePaginationInfo() {
    const paginationInfo = document.querySelector('.pagination-info');
    if (paginationInfo) {
      const start = ((currentPage - 1) * pageSize) + 1;
      const end = Math.min(currentPage * pageSize, totalRecords);
      paginationInfo.textContent = `Showing ${start}-${end} of ${totalRecords} records`;
    }
  }
  
  // Initialize filters
  function initializeFilters() {
    const searchInput = document.getElementById('kirSearch');
    const statusFilter = document.getElementById('kirStatusFilter');
    const negeriFilter = document.getElementById('kirNegeriFilter');
    
    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        currentFilters.search = e.target.value;
        currentPage = 1; // Reset to first page
        loadKIRData();
      });
    }
    
    if (statusFilter) {
      statusFilter.addEventListener('change', (e) => {
        currentFilters.status = e.target.value;
        currentPage = 1; // Reset to first page
        loadKIRData();
      });
    }
    
    if (negeriFilter) {
      negeriFilter.addEventListener('change', (e) => {
        currentFilters.negeri = e.target.value;
        currentPage = 1; // Reset to first page
        loadKIRData();
      });
    }
  }
  
  // Expose methods globally for onclick handlers
  window.kirManagement = {
    loadKIRData,
    viewKIRDetails: (id) => console.log('View KIR:', id),
    editKIR: (id) => console.log('Edit KIR:', id),
    deleteKIR: (id) => console.log('Delete KIR:', id)
  };
  
  // Initialize
  initializeFilters();
  loadKIRData();
}

// Spouse conditional logic for KIR form
export function initializeSpouseConditionalLogic() {
  const statusPerkahwinanSelect = document.getElementById('status-perkahwinan');
  const spouseSection = document.getElementById('spouse-section');
  const airSection = document.getElementById('air-section');
  const addAIRManualBtn = document.getElementById('add-air-manual-btn');
  
  console.log('Initializing spouse conditional logic...');
  console.log('Elements found:', {
    statusPerkahwinanSelect: !!statusPerkahwinanSelect,
    spouseSection: !!spouseSection,
    airSection: !!airSection,
    addAIRManualBtn: !!addAIRManualBtn
  });
  
  if (!statusPerkahwinanSelect) {
    console.log('Status perkahwinan select not found, skipping spouse logic initialization');
    return;
  }
  
  function toggleSpouseAndAIRSections() {
    const status = statusPerkahwinanSelect.value;
    console.log('Toggling spouse and AIR sections for status:', status);
    
    // Show/hide spouse section - show for married, divorced, or widowed
    if (spouseSection) {
      if (status === 'Berkahwin' || status === 'Bercerai' || status === 'Balu/Duda') {
        spouseSection.style.display = 'block';
        // Make spouse fields required only if currently married
        const spouseRequiredFields = spouseSection.querySelectorAll('input[data-required-if-married]');
        spouseRequiredFields.forEach(field => {
          field.required = (status === 'Berkahwin');
        });
      } else {
        spouseSection.style.display = 'none';
        // Remove required from spouse fields
        const spouseFields = spouseSection.querySelectorAll('input');
        spouseFields.forEach(field => {
          field.required = false;
          field.value = ''; // Clear values
        });
      }
    }
    
    // Show/hide AIR section based on marriage status
    if (airSection) {
      if (status === 'Berkahwin' || status === 'Bercerai' || status === 'Balu/Duda') {
        console.log('Showing AIR section for married/divorced/widowed status');
        airSection.style.display = 'block';
      } else {
        // Keep AIR section hidden by default for single, but allow manual show
        console.log('Hiding AIR section for single status');
        airSection.style.display = 'none';
      }
    } else {
      console.log('AIR section element not found!');
    }
    
    // Show/hide manual AIR button
    if (addAIRManualBtn) {
      if (status === 'Bujang' || status === '') {
        addAIRManualBtn.style.display = 'inline-block';
      } else {
        addAIRManualBtn.style.display = 'none';
      }
    }
  }
  
  // Manual AIR section toggle
  if (addAIRManualBtn) {
    addAIRManualBtn.addEventListener('click', () => {
      if (airSection) {
        airSection.style.display = 'block';
        addAIRManualBtn.style.display = 'none';
      }
    });
  }
  
  // Add event listener
  statusPerkahwinanSelect.addEventListener('change', toggleSpouseAndAIRSections);
  
  // Initialize on page load
  toggleSpouseAndAIRSections();
}

// Setup functions for different sections
export function setupUserManagementListeners() {
  // User management event listeners will be set up when the section is active
  console.log('User management listeners initialized');
}

export function setupKIRManagementListeners() {
  // KIR management event listeners will be set up when the section is active
  console.log('KIR management listeners initialized');
}

export function setupCiptaKIRListeners() {
  // Cipta KIR event listeners will be set up when the section is active
  console.log('Cipta KIR listeners initialized');
}

export function setupProgramKehadiranListeners() {
  // Program & Kehadiran event listeners will be set up when the section is active
  console.log('Program & Kehadiran listeners initialized');
}

export function setupSenariKIRListeners() {
  // Senarai KIR event listeners will be set up when the section is active
  console.log('Senarai KIR listeners initialized');
}

export function setupReportsListeners() {
  // Reports event listeners will be set up when the section is active
  console.log('Reports listeners initialized');
}

export function setupSettingsListeners() {
  // Settings event listeners will be set up when the section is active
  console.log('Settings listeners initialized');
}

export function setupFinancialTrackingListeners() {
  // Financial tracking event listeners will be set up when the section is active
  console.log('Financial tracking listeners initialized');
}