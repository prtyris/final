import React, { useState } from 'react';
import './SubscriptionPage.css';
import logo from './assets/logo.png';
import Sidebar from './Sidebar';
import SubscriptionDetailsPage from './SubscriptionDetailsPage';

const SubscriptionPage = ({ onSubscribe, onLogout, onNavigateToProfile }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [activeTab, setActiveTab] = useState('subscription');
  const [showSubscriptionDetails, setShowSubscriptionDetails] = useState(false);

  const plans = [
    {
      id: 'starter',
      name: 'Starter',
      type: 'Free Trial',
      price: '₱0',
      period: '/forever',
      description: 'Perfect for trying out our platform',
      color: '#10b981',
      bgGradient: 'linear-gradient(135deg, #f0fdf4 0%, #dcfce7 100%)',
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
      color: '#3B82F6',
      bgGradient: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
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
      color: '#8b5cf6',
      bgGradient: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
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

  const handleSubscribe = (plan) => {
    setSelectedPlan(plan);
    setShowSubscriptionDetails(true);
    if (onSubscribe) {
      onSubscribe(plan.id);
    }
  };

  const handleBackToPlans = () => {
    setShowSubscriptionDetails(false);
    setSelectedPlan(null);
  };

  const handleTabChange = (tabId) => {
    setActiveTab(tabId);
    if (tabId === 'profile') {
      onNavigateToProfile();
    }
  };

  // If showing subscription details, render the details page
  if (showSubscriptionDetails && selectedPlan) {
    return (
      <div className="subscription-page">
        <Sidebar activeTab={activeTab} onTabChange={handleTabChange} onLogout={onLogout} />
        <SubscriptionDetailsPage 
          selectedPlan={selectedPlan.id} 
          onBack={handleBackToPlans} 
        />
      </div>
    );
  }

  return (
    <div className="subscription-page">
      <Sidebar activeTab={activeTab} onTabChange={handleTabChange} onLogout={onLogout} />

      <main className="subscription-main">
        <div className="subscription-header">
          <div className="header-badge">
            <span className="badge-text">Flexible Pricing</span>
          </div>
          <h1>Choose Your <span className="gradient-title">Plan</span></h1>
          <p>Select the plan that fits your clinic's needs best.</p>
        </div>

        <div className="plans-container">
          {plans.map((plan) => (
            <div 
              key={plan.id} 
              className={`plan-card ${plan.popular ? 'popular' : ''} ${plan.isCurrent ? 'current' : ''}`}
              style={{ background: plan.bgGradient }}
            >
              {plan.popular && (
                <div className="popular-badge">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                  </svg>
                  Most Popular
                </div>
              )}
              {plan.savings && <div className="savings-badge">{plan.savings}</div>}
              
              <div className="plan-icon" style={{ background: plan.color }}>
                {plan.id === 'starter' && (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M20 12v2a8 8 0 0 1-8 8H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h14z"/>
                    <circle cx="12" cy="12" r="4"/>
                  </svg>
                )}
                {plan.id === 'monthly' && (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <circle cx="12" cy="12" r="10"/>
                    <polyline points="12 6 12 12 16 14"/>
                  </svg>
                )}
                {plan.id === 'annual' && (
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2">
                    <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12s4.48 10 10 10"/>
                    <path d="M12 6v6l4 2"/>
                  </svg>
                )}
              </div>

              <div className="plan-header">
                <h3 className="plan-name">{plan.name}</h3>
                {plan.type && <span className="plan-type">{plan.type}</span>}
              </div>
              
              <div className="plan-price">
                <span className="currency">₱</span>
                <span className="price">{plan.price.replace('₱', '')}</span>
                <span className="period">{plan.period}</span>
              </div>
              
              <p className="plan-description">{plan.description}</p>
              
              <div className="plan-features-title">What's included:</div>
              <ul className="plan-features">
                {plan.features.map((feature, index) => (
                  <li key={index}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={plan.color} strokeWidth="2">
                      <polyline points="20 6 9 17 4 12"/>
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>
              
              <button 
                className={`subscribe-plan-btn ${plan.isCurrent ? 'current-plan' : ''}`}
                style={!plan.isCurrent && !plan.popular ? { background: plan.color } : {}}
                onClick={() => !plan.isCurrent && handleSubscribe(plan)}
                disabled={plan.isCurrent}
              >
                {plan.buttonText}
                {!plan.isCurrent && (
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M5 12h14M12 5l7 7-7 7"/>
                  </svg>
                )}
              </button>
            </div>
          ))}
        </div>

        <div className="subscription-note">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
          </svg>
          <span>No credit card required • Billed monthly, cancel anytime</span>
        </div>
      </main>
    </div>
  );
};

export default SubscriptionPage;