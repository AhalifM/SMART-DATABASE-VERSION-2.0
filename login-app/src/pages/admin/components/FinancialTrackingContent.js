export function createFinancialTrackingContent() {
  return `
    <div id="financial-tracking-content" class="content-section">
      <div class="section-header">
        <h3 class="section-title">Financial Tracking</h3>
        <p class="section-description">Monitor and analyze financial data across all KIR records</p>
      </div>
      
      <!-- Financial Overview Sub-tab -->
      <div id="financial-overview-content" class="sub-content-section active spacing">
        <div class="financial-stats-grid">
          <div class="stat-card financial-card">
            <div class="stat-header">
              <h3 class="stat-title">Jumlah Terkumpul</h3>
              <span class="stat-icon">💵</span>
            </div>
            <p class="stat-value" id="total-income">RM 0.00</p>
            <p class="stat-change positive">+5.2% from last month</p>
          
          </div>
          <div class="stat-card financial-card">
            <div class="stat-header">
              <h3 class="stat-title">Baki Semasa</h3>
              <span class="stat-icon">💸</span>
            </div>
            <p class="stat-value" id="total-expenses">RM 0.00</p>
            <p class="stat-change negative">+2.1% from last month</p>
          </div>
          <!-- Transaksi Terkini card removed as requested -->
          <div class="stat-card financial-card" style="display: none;">
            <div class="stat-header">
              <h3 class="stat-title">Pending Income</h3>
              <span class="stat-icon">⚖️</span>
            </div>
            <p class="stat-value" id="net-balance">RM 0.00</p>
            <p class="stat-change" id="balance-change">Calculated automatically</p>
          </div>
        </div>
        
        <!-- Financial charts container removed as requested -->
        
        <div class="financial-actions">
          <div class="action-buttons" style="display: flex; flex-wrap: wrap; gap: 25px; margin: 30px 0;">
            <button class="action-btn primary-action" id="money-in-btn">
              <span>💵</span>
              Money In
            </button>
            <button class="action-btn primary-action" id="money-out-btn">
              <span>💸</span>
              Money Out
            </button>
            
            <div style="width: 100%; height: 15px;"></div>
            
            <button class="action-btn" id="generate-income-report">
              <span>📊</span>
              Generate Income Report
            </button>
            <button class="action-btn" id="generate-expense-report">
              <span>📈</span>
              Generate Expense Report
            </button>
            
            <button class="action-btn" id="export-financial-data">
              <span>📤</span>
              Export Financial Data
            </button>
            <button class="action-btn" id="show-all-transactions">
              <span>📋</span>
              Show All Transactions
            </button>
          </div>
        </div>
        
        <!-- All Transactions Modal -->
        <div id="all-transactions-modal" class="modal">
          <div class="modal-content">
            <div class="modal-header">
              <h2>All Transactions</h2>
              <span class="close-modal">&times;</span>
            </div>
            <div class="modal-body">
              <div class="transactions-container">
                <div class="transactions-filters">
                  <select id="transaction-type-filter">
                    <option value="all">All Transactions</option>
                    <option value="income">Income Only</option>
                    <option value="expense">Expenses Only</option>
                  </select>
                  <input type="date" id="transaction-date-filter">
                  <button id="reset-transaction-filters">Reset Filters</button>
                </div>
                <div class="transactions-list" id="all-transactions-list">
                  <p class="loading-text">Loading transactions...</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <!-- Money In Sub-tab -->
      <div id="financial-money-in-content" class="sub-content-section">
        <div class="section-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="back-btn" id="money-in-back-btn">
              <span>⬅️</span>
              Back to Overview
            </button>
            <h3 class="section-title">Money In - Add Income Entry</h3>
          </div>
          <p class="section-description">Record new income sources and amounts</p>
        </div>
        
        <div class="form-container">
          <form id="income-entry-form" class="income-form">
            <div class="form-grid">
              <div class="form-group">
                <label for="income-date" class="form-label">Date</label>
                <input type="date" id="income-date" name="date" class="form-input" required>
              </div>
              
              <div class="form-group">
                <label for="income-source" class="form-label">Income Source</label>
                <input type="text" id="income-source" name="source" class="form-input" 
                       placeholder="e.g., Client Name, Government Grant, etc." required>
              </div>
              
              <div class="form-group">
                <label for="income-category" class="form-label">Category</label>
                <select id="income-category" name="category" class="form-select" required>
                  <option value="">Select Category</option>
                  <option value="sales-revenue">Sales Revenue</option>
                  <option value="service-income">Service Income</option>
                  <option value="grants-funding">Grants & Funding</option>
                  <option value="donations">Donations</option>
                  <option value="investment-returns">Investment Returns</option>
                  <option value="other-revenue">Other Revenue</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="income-amount" class="form-label">Amount (RM)</label>
                <input type="number" id="income-amount" name="amount" class="form-input" 
                       placeholder="0.00" step="0.01" min="0" required>
              </div>
              
              <div class="form-group full-width">
                <label for="income-description" class="form-label">Description</label>
                <textarea id="income-description" name="description" class="form-textarea" 
                          placeholder="Additional details about this income entry..." rows="3"></textarea>
              </div>
              
              <div class="form-group">
                <label for="income-reference" class="form-label">Reference Number (Optional)</label>
                <input type="text" id="income-reference" name="reference" class="form-input" 
                       placeholder="Invoice/Receipt number">
              </div>
              
              <div class="form-group">
                <label for="income-payment-method" class="form-label">Payment Method</label>
                <select id="income-payment-method" name="paymentMethod" class="form-select" required>
                  <option value="">Select Payment Method</option>
                  <option value="bank-transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                  <option value="cheque">Cheque</option>
                  <option value="online-payment">Online Payment</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            
            <div class="form-actions">
              <button type="button" id="clear-form-btn" class="btn btn-secondary">
                <span class="btn-icon">🔄</span>
                Clear Form
              </button>
              <button type="submit" id="submit-income-btn" class="btn btn-primary">
                <span class="btn-icon">💾</span>
                Save Income Entry
              </button>
            </div>
          </form>
          
          <div id="form-message" class="form-message" style="display: none;"></div>
        </div>
      </div>
      
      <!-- Money Out Sub-tab -->
      <div id="financial-money-out-content" class="sub-content-section">
        <div class="section-header">
          <div style="display: flex; align-items: center; gap: 10px;">
            <button class="back-btn" id="money-out-back-btn">
              <span>⬅️</span>
              Back to Overview
            </button>
            <h3 class="section-title">Money Out - Add Expense Entry</h3>
          </div>
          <p class="section-description">Record new company expenses and outgoing payments</p>
        </div>
        
        <div class="form-container">
          <form id="expense-entry-form" class="expense-form">
            <div class="form-grid">
              <div class="form-group">
                <label for="expense-date" class="form-label">Date</label>
                <input type="date" id="expense-date" name="date" class="form-input" required>
              </div>
              
              <div class="form-group">
                <label for="expense-vendor" class="form-label">Vendor/Payee</label>
                <input type="text" id="expense-vendor" name="vendor" class="form-input" 
                       placeholder="e.g., Office Supplies Co, TNB, Staff Member" required>
              </div>
              
              <div class="form-group">
                <label for="expense-category" class="form-label">Category</label>
                <select id="expense-category" name="category" class="form-select" required>
                  <option value="">Select Category</option>
                  <option value="operating-expenses">Operating Expenses</option>
                  <option value="staff-salaries">Staff Salaries</option>
                  <option value="equipment-supplies">Equipment & Supplies</option>
                  <option value="marketing-advertising">Marketing & Advertising</option>
                  <option value="utilities">Utilities</option>
                  <option value="rent-facilities">Rent & Facilities</option>
                  <option value="professional-services">Professional Services</option>
                  <option value="travel-transport">Travel & Transport</option>
                  <option value="maintenance-repairs">Maintenance & Repairs</option>
                  <option value="insurance">Insurance</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div class="form-group">
                <label for="expense-amount" class="form-label">Amount (RM)</label>
                <input type="number" id="expense-amount" name="amount" class="form-input" 
                       step="0.01" min="0" placeholder="0.00" required>
              </div>
              
              <div class="form-group full-width">
                <label for="expense-description" class="form-label">Description</label>
                <textarea id="expense-description" name="description" class="form-textarea" 
                          rows="3" placeholder="Additional details about this expense..."></textarea>
              </div>
              
              <div class="form-group">
                <label for="expense-reference" class="form-label">Reference Number</label>
                <input type="text" id="expense-reference" name="reference" class="form-input" 
                       placeholder="Invoice/Receipt number">
              </div>
              
              <div class="form-group">
                <label for="expense-payment-method" class="form-label">Payment Method</label>
                <select id="expense-payment-method" name="paymentMethod" class="form-select" required>
                  <option value="">Select Payment Method</option>
                  <option value="bank-transfer">Bank Transfer</option>
                  <option value="cash">Cash</option>
                  <option value="cheque">Cheque</option>
                  <option value="credit-card">Credit Card</option>
                  <option value="online-payment">Online Payment</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>
            
            <div class="form-actions">
              <button type="button" id="clear-expense-form-btn" class="btn btn-secondary">
                <span class="btn-icon">🔄</span>
                Clear Form
              </button>
              <button type="submit" id="submit-expense-btn" class="btn btn-primary">
                <span class="btn-icon">💾</span>
                Save Expense Entry
              </button>
            </div>
          </form>
          
          <div id="expense-form-message" class="form-message" style="display: none;"></div>
        </div>
      </div>
    </div>
  `;
}