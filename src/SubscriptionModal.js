import React, { useState } from 'react';
import './SubscriptionModal.css';
import logo from './assets/logo.png';

const SubscriptionModal = ({ onClose }) => {
  const [selectedPlan, setSelectedPlan] = useState(null);

  const plans = [
    {
      id: 'free',
      name: 'Free Trial',
      price: '₱0',
      period: '/forever',
      features: [
        '1 user access',
        'Basic clinic tools',
        'Limited support',
        'No commitment'
      ],
      buttonText: 'Subscribe Now',
      popular: false
    },
    {
      id: 'monthly',
      name: 'Monthly Plan',
      price: '₱499',
      period: '/month',
      features: [
        '5 user access',
        'Full feature access',
        'Priority support',
        'Cancel anytime',
        'Data backup'
      ],
      buttonText: 'Subscribe Now',
      popular: true
    },
    {
      id: 'annual',
      name: 'Annual Plan',
      price: '₱4,999',
      period: '/year',
      features: [
        'Up to 10 users',
        'Full feature + analytics',
        '24/7 support',
        '2 months free',
        'Dedicated manager'
      ],
      buttonText: 'Subscribe Now',
      popular: false
    }
  ];

  const handleSubscribe = (planId) => {
    setSelectedPlan(planId);
    console.log('Subscribed to plan:', planId);
    // Add your subscription logic here
  };

  const handleOverlayClick = (e) => {
    if (e.target.className === 'modal-overlay') {
      onClose();
    }
  };

  return (
    <div className="modal-overlay" onClick={handleOverlayClick}>
      <div className="subscription-modal-container">
        <button className="modal-close" onClick={onClose}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <line x1="18" y1="6" x2="6" y2="18"/>
            <line x1="6" y1="6" x2="18" y2="18"/>
          </svg>
        </button>

        <div className="subscription-card">
          <div className="subscription-header">
            <img src={logo} alt="FinalHealth Logo" className="subscription-logo" />
            <h1>Choose Your Plan</h1>
            <p>Select the perfect plan for your clinic</p>
          </div>

          <div className="plans-container">
            {plans.map((plan) => (
              <div key={plan.id} className={`plan-card ${plan.popular ? 'popular' : ''}`}>
                {plan.popular && <div className="popular-badge">Most Popular</div>}
                <h3 className="plan-name">{plan.name}</h3>
                <div className="plan-price">
                  <span className="price">{plan.price}</span>
                  <span className="period">{plan.period}</span>
                </div>
                <ul className="plan-features">
                  {plan.features.map((feature, index) => (
                    <li key={index}>
                      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2">
                        <polyline points="20 6 9 17 4 12"/>
                      </svg>
                      {feature}
                    </li>
                  ))}
                </ul>
                <button 
                  className={`subscribe-btn ${plan.id}`}
                  onClick={() => handleSubscribe(plan.id)}
                >
                  {plan.buttonText}
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SubscriptionModal;