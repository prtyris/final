import React, { useState } from 'react';
import './SubscriptionPage.css';
import logo from './assets/logo.png';

const SubscriptionPage = ({ onSubscribe, onLogout, userType = 'user' }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeTab, setActiveTab] = useState('subscription');

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      type: 'Free Trial',
      price: '₱0',
      period: '/forever',
      description: 'Perfect for trying out our platform',
      features: [
        '1 user access',
        'Basic clinic tools',
        'Limited support',
        'No commitment'
      ],
      buttonText: 'Current Plan',
      popular: false,
      isCurrent: true
    },
    {
      id: 'monthly',
      name: 'Monthly Plan',
      price: '₱499',
      period: '/month',
      description: 'Ideal for growing clinics',
      features: [
        '2 user access',
        'Full feature access',
        'Priority support',
        'Cancel anytime',
        'Data backup'
      ],
      buttonText: 'Subscribe Now',
      popular: true,
      isCurrent: false
    },
    {
      id: 'annual',
      name: 'Annual Plan',
      price: '₱4,999',
      period: '/year',
      description: 'Best value for established clinics',
      features: [
        '5 user access',
        'Full feature access + analytics',
        '24/7 priority support',
        '2 months free',
        'Dedicated account manager'
      ],
      buttonText: 'Subscribe Now',
      popular: false,
      isCurrent: false,
      savings: 'Save 17%'
    }
  ];

  const handleSubscribe = (planId) => {
    setSelectedPlan(planId);
    onSubscribe(planId);
  };

  return (
    <div className="subscription-page">
      {/* Sidebar */}
      <aside className="subscription-sidebar">
        <div className="sidebar-header">
          <img src={logo} alt="FinalHealth Logo" className="sidebar-logo" />
          <h2>FinalHealth</h2>
        </div>
        
        <div className="user-info">
          <div className="user-avatar">
            <span>U</span>
          </div>
          <div className="user-details">
            <p className="user-name">User Name</p>
            <p className="user-email">user@finalhealth.com</p>
          </div>
        </div>

        <nav className="sidebar-nav">
          <button className={`nav-item ${activeTab === 'subscription' ? 'active' : ''}`} onClick={() => setActiveTab('subscription')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 12v2a8 8 0 0 1-8 8H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h14z"/>
              <circle cx="12" cy="12" r="4"/>
            </svg>
            <span>Subscription</span>
          </button>
          <button className="nav-item" onClick={() => setActiveTab('dashboard')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/>
              <polyline points="17 21 17 13 7 13 7 21"/>
              <polyline points="7 3 7 8 15 8"/>
            </svg>
            <span>Dashboard</span>
          </button>
          <button className="nav-item" onClick={() => setActiveTab('appointments')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="4" width="18" height="18" rx="2" ry="2"/>
              <line x1="16" y1="2" x2="16" y2="6"/>
              <line x1="8" y1="2" x2="8" y2="6"/>
              <line x1="3" y1="10" x2="21" y2="10"/>
            </svg>
            <span>Appointments</span>
          </button>
          <button className="nav-item" onClick={() => setActiveTab('patients')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/>
              <circle cx="9" cy="7" r="4"/>
              <path d="M23 21v-2a4 4 0 0 0-3-3.87"/>
              <path d="M16 3.13a4 4 0 0 1 0 7.75"/>
            </svg>
            <span>Patients</span>
          </button>
          <button className="nav-item" onClick={() => setActiveTab('schedule')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="10"/>
              <polyline points="12 6 12 12 16 14"/>
            </svg>
            <span>Doctor Schedule</span>
          </button>
          <button className="nav-item" onClick={() => setActiveTab('profile')}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M20 12v2a8 8 0 0 1-8 8H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h14z"/>
              <circle cx="12" cy="12" r="4"/>
            </svg>
            <span>Profile</span>
          </button>
        </nav>

        <button className="logout-btn" onClick={onLogout}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/>
            <polyline points="16 17 21 12 16 7"/>
            <line x1="21" y1="12" x2="9" y2="12"/>
          </svg>
          <span>Logout</span>
        </button>

        <div className="sidebar-footer">
          <p>No credit card required</p>
          <p>Billed monthly, cancel anytime</p>
        </div>
      </aside>

      {/* Main Content - Subscription Plans */}
      <main className="subscription-main">
        <div className="subscription-header">
          <h1>Choose Your Plan</h1>
          <p>Select the plan that fits your clinic's needs best.</p>
        </div>

        <div className="plans-container">
          {plans.map((plan) => (
            <div key={plan.id} className={`plan-card ${plan.popular ? 'popular' : ''} ${plan.isCurrent ? 'current' : ''}`}>
              {plan.popular && <div className="popular-badge">Most Popular</div>}
              {plan.savings && <div className="savings-badge">{plan.savings}</div>}
              
              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                {plan.type && <span className="plan-type">{plan.type}</span>}
              </div>
              
              <div className="plan-price">
                <span className="price">{plan.price}</span>
                <span className="period">{plan.period}</span>
              </div>
              
              <p className="plan-description">{plan.description}</p>
              
              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                className={`subscribe-plan-btn ${plan.isCurrent ? 'current-plan' : ''}`}
                onClick={() => !plan.isCurrent && handleSubscribe(plan.id)}
                disabled={plan.isCurrent}
              >
                {plan.buttonText}
              </button>
            </div>
          ))}
        </div>

        <div className="subscription-note">
          <p>No credit card required • Billed monthly, cancel anytime</p>
        </div>
      </main>
    </div>
  );
};

export default SubscriptionPage;