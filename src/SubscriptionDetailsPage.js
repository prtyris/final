import React, { useState } from 'react';
import './SubscriptionDetailsPage.css';

const SubscriptionDetailsPage = ({ onBack, selectedPlan }) => {
  const [showReceipt, setShowReceipt] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);

  const subscriptionData = {
    plan: selectedPlan === 'annual' ? 'Annual Plan' : 'Monthly Plan',
    price: selectedPlan === 'annual' ? '₱4,999' : '₱499',
    period: selectedPlan === 'annual' ? '/year' : '/month',
    users: selectedPlan === 'annual' ? 5 : 2,
    patients: selectedPlan === 'annual' ? 100 : 50,
    startDate: 'May 11, 2026',
    endDate: selectedPlan === 'annual' ? 'May 11, 2027' : 'Jun 11, 2026',
    status: 'Active',
    autoRenew: 'Disabled',
    receiptId: 'SUB2026-349',
    company: 'Acme Solutions Inc.',
    address: 'Main Street, 10115 Metro Manila',
    vatNumber: 'PH123456789',
    paymentDate: 'May 11, 2026 at 09:51 PM'
  };

  const handleViewReceipt = () => {
    setShowReceipt(true);
  };

  const handleCancelSubscription = () => {
    setShowCancelModal(true);
  };

  const confirmCancel = () => {
    setShowCancelModal(false);
    alert('Subscription cancelled successfully');
  };

  const closeReceipt = () => {
    setShowReceipt(false);
  };

  // Receipt Modal Component
  const ReceiptModal = () => (
    <div className="receipt-modal-overlay" onClick={closeReceipt}>
      <div className="receipt-modal" onClick={(e) => e.stopPropagation()}>
        <button className="receipt-close" onClick={closeReceipt}>×</button>
        
        <div className="receipt-header">
          <div className="receipt-logo">
            <span>FinalHealth</span>
          </div>
          <div className="receipt-badge">
            <span>Active</span>
            <span className="receipt-id">{subscriptionData.receiptId}</span>
          </div>
        </div>

        <div className="receipt-plan-info">
          <h2>🎉 {subscriptionData.plan}</h2>
          <p className="receipt-price">{subscriptionData.price} - {subscriptionData.users} user(s) - {subscriptionData.patients} patients</p>
          <p className="receipt-period">Annual subscription plan</p>
        </div>

        <div className="receipt-company">
          <div className="company-icon">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <rect x="2" y="7" width="20" height="14" rx="2" ry="2"/>
              <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/>
            </svg>
          </div>
          <div className="company-details">
            <strong>{subscriptionData.company}</strong>
            <p>{subscriptionData.address} • {subscriptionData.vatNumber}</p>
          </div>
        </div>

        <div className="receipt-title">
          <h3>Subscription Payment Receipt</h3>
          <p>{subscriptionData.paymentDate}</p>
        </div>

        <div className="receipt-table">
          <table>
            <thead>
              <tr>
                <th>Description</th>
                <th>Quantity</th>
                <th>Unit Price</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{subscriptionData.plan} Subscription</td>
                <td>1</td>
                <td>{subscriptionData.price}</td>
                <td>{subscriptionData.price}</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="receipt-summary">
          <div className="summary-line">
            <span>Subtotal:</span>
            <span>{subscriptionData.price}</span>
          </div>
          <div className="summary-line">
            <span>VAT (12%):</span>
            <span>₱0.00</span>
          </div>
          <div className="summary-line total">
            <span>Total Payment</span>
            <span>{subscriptionData.price}</span>
          </div>
          <p className="tax-note">Including all taxes</p>
        </div>

        <div className="receipt-footer">
          <p>This receipt was generated with the help of our partner, SecurePay Solutions</p>
          <div className="eco-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
            <span>Eco-friendly digital receipt</span>
          </div>
          <p className="eco-text">By using this digital receipt, you are saving paper and reducing CO₂ emissions.</p>
        </div>

        <button className="back-to-dashboard" onClick={closeReceipt}>
          Back to Dashboard
        </button>
      </div>
    </div>
  );

  // Cancel Modal Component
  const CancelModal = () => (
    <div className="cancel-modal-overlay" onClick={() => setShowCancelModal(false)}>
      <div className="cancel-modal" onClick={(e) => e.stopPropagation()}>
        <div className="cancel-icon">⚠️</div>
        <h3>Cancel Subscription</h3>
        <p>Are you sure you want to cancel your subscription? You will lose access to premium features at the end of your billing cycle.</p>
        <div className="cancel-actions">
          <button className="cancel-no" onClick={() => setShowCancelModal(false)}>Keep Subscription</button>
          <button className="cancel-yes" onClick={confirmCancel}>Yes, Cancel</button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="subscription-details-page">
      <div className="subscription-details-container">
        {/* Welcome Banner */}
        <div className="welcome-banner-premium">
          <div className="confetti"></div>
          <div className="welcome-content">
            <h2>🎉 Welcome to Premium!</h2>
            <p>Your subscription is now active. Enjoy exclusive features!</p>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="details-grid">
          {/* Left Column - Subscription Info */}
          <div className="details-card subscription-info-card">
            <div className="plan-badge-premium">
              <div className="plan-icon">🚀</div>
              <div className="plan-text">
                <h3>Free Plan</h3>
                <span className="subscribed-badge">✨ You're Subscribed!</span>
                <p>Welcome to your Premium plan</p>
              </div>
            </div>

            <div className="plan-includes">
              <h4>Your Plan Includes:</h4>
              <div className="includes-list">
                <div className="include-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Premium features</span>
                </div>
                <div className="include-item">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="2">
                    <polyline points="20 6 9 17 4 12"/>
                  </svg>
                  <span>Priority support</span>
                </div>
              </div>
            </div>

            <div className="subscription-details-grid">
              <div className="detail-section">
                <h4>Subscription Details</h4>
                <div className="detail-row">
                  <span className="detail-label">Plan:</span>
                  <span className="detail-value">{subscriptionData.plan}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Start Date:</span>
                  <span className="detail-value">{subscriptionData.startDate}</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Status:</span>
                  <span className="detail-value status-active">● Active</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">End Date:</span>
                  <span className="detail-value">{subscriptionData.endDate}</span>
                </div>
              </div>
              <div className="detail-section">
                <h4>Users</h4>
                <div className="detail-row">
                  <span className="detail-label">Users:</span>
                  <span className="detail-value">{subscriptionData.users} users</span>
                </div>
                <div className="detail-row">
                  <span className="detail-label">Auto-renew:</span>
                  <span className="detail-value">{subscriptionData.autoRenew}</span>
                </div>
              </div>
            </div>

            <div className="action-buttons">
              <button className="view-receipt-btn" onClick={handleViewReceipt}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                  <polyline points="14 2 14 8 20 8"/>
                  <line x1="16" y1="13" x2="8" y2="13"/>
                  <line x1="16" y1="17" x2="8" y2="17"/>
                  <polyline points="10 9 9 9 8 9"/>
                </svg>
                View Receipt
              </button>
              <button className="cancel-subscription-btn" onClick={handleCancelSubscription}>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <circle cx="12" cy="12" r="10"/>
                  <line x1="18" y1="6" x2="6" y2="18"/>
                </svg>
                Cancel Subscription
              </button>
            </div>
          </div>

          {/* Right Column - Usage Stats */}
          <div className="details-card usage-card">
            <h3>Your Usage</h3>
            <div className="usage-stats">
              <div className="usage-stat">
                <div className="usage-circle">
                  <svg width="60" height="60" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#e2e8f0" strokeWidth="12"/>
                    <circle cx="60" cy="60" r="54" fill="none" stroke="#3B82F6" strokeWidth="12" strokeDasharray="339" strokeDashoffset="0" transform="rotate(-90 60 60)"/>
                  </svg>
                  <div className="usage-percent">
                    <span className="percent-value">0</span>
                    <span className="percent-sign">%</span>
                  </div>
                </div>
                <div className="usage-label">Active Users</div>
                <div className="usage-numbers">0/{subscriptionData.users}</div>
              </div>
              <div className="usage-stat">
                <div className="usage-stat-value">0</div>
                <div className="usage-label">Patients</div>
                <div className="usage-numbers">0/{subscriptionData.patients}</div>
              </div>
              <div className="usage-stat">
                <div className="usage-stat-value">0</div>
                <div className="usage-label">Months Remaining</div>
                <div className="usage-numbers">0/12</div>
              </div>
            </div>
          </div>
        </div>

        {/* Next Billing Section */}
        <div className="billing-section-detailed">
          <div className="billing-header">
            <h3>Next Billing</h3>
            <span className="billing-status">Active</span>
          </div>
          <div className="billing-amount">
            <span className="amount">{subscriptionData.price}</span>
            <span className="period">due on {subscriptionData.endDate}</span>
          </div>
        </div>

        {/* Payment History */}
        <div className="payment-history-section">
          <h3>Payment History</h3>
          <div className="payment-list">
            <div className="payment-item">
              <div className="payment-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2">
                  <rect x="2" y="5" width="20" height="14" rx="2"/>
                  <line x1="2" y1="10" x2="22" y2="10"/>
                </svg>
              </div>
              <div className="payment-details">
                <div className="payment-title">{subscriptionData.plan} Subscription</div>
                <div className="payment-date">{subscriptionData.paymentDate}</div>
              </div>
              <div className="payment-amount">{subscriptionData.price}</div>
              <span className="payment-status paid">Paid</span>
            </div>
          </div>
          <button className="subscription-history-btn">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/>
              <circle cx="12" cy="12" r="3"/>
            </svg>
            Subscription History
          </button>
        </div>

        {/* Support Section */}
        <div className="support-section">
          <p>For any issues with the platform, please contact us at <a href="mailto:support@finalhealth.com">support@finalhealth.com</a> for any inquiries or feedback.</p>
        </div>
      </div>

      {showReceipt && <ReceiptModal />}
      {showCancelModal && <CancelModal />}
    </div>
  );
};

export default SubscriptionDetailsPage;