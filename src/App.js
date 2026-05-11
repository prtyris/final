import React, { useState, useEffect } from 'react';
import './App.css';
import logo from './assets/logo.png';
import SignupModal from './SignupModal';
import SubscriptionModal from './SubscriptionModal';
import LoginModal from './LoginModal';
import AdminLoginModal from './AdminLoginModal';
import AdminRegisterModal from './AdminRegisterModal';
import SubscriptionPage from './SubscriptionPage';
import ProfilePage from './ProfilePage';

// Import team images
import carlImg from './team/carl.jpg';
import carljImg from './team/carlj.jpg';
import teacherImg from './team/teacher.jpg';
import marizImg from './team/mariz.jpg';
import elenaImg from './team/elena.jpg';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState('home');
  const [showSignup, setShowSignup] = useState(false);
  const [showSubscription, setShowSubscription] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [showAdminLogin, setShowAdminLogin] = useState(false);
  const [showAdminRegister, setShowAdminRegister] = useState(false);
  const [showSubscriptionPage, setShowSubscriptionPage] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [liveStats, setLiveStats] = useState({
    todayAppointments: 12,
    totalScheduled: 23,
    normalQueue: { progress: 2, waiting: 8, avgWait: 10 },
    priorityQueue: { progress: 1, waiting: 3, avgWait: 5 },
    nowServing: { number: 142, doctor: "Dr. Carlo Bilbao" }
  });

  useEffect(() => {
    const interval = setInterval(() => {
      setLiveStats(prev => ({
        ...prev,
        nowServing: {
          number: prev.nowServing.number + Math.floor(Math.random() * 2),
          doctor: prev.nowServing.doctor
        }
      }));
    }, 15000);
    return () => clearInterval(interval);
  }, []);

  // Modal handlers
  const handleOpenSignup = () => setShowSignup(true);
  const handleCloseSignup = () => setShowSignup(false);
  const handleSwitchToLogin = () => { setShowSignup(false); setShowLogin(true); };
  
  const handleOpenSubscription = () => setShowSubscription(true);
  const handleCloseSubscription = () => setShowSubscription(false);
  
  const handleOpenLogin = () => setShowLogin(true);
  const handleCloseLogin = () => setShowLogin(false);
  const handleSwitchToSignup = () => { setShowLogin(false); setShowSignup(true); };
  
  const handleOpenAdminLogin = () => { setShowLogin(false); setShowAdminLogin(true); };
  const handleCloseAdminLogin = () => setShowAdminLogin(false);
  
  const handleOpenAdminRegister = () => { setShowAdminLogin(false); setShowAdminRegister(true); };
  const handleCloseAdminRegister = () => setShowAdminRegister(false);
  const handleSwitchToAdminLogin = () => { setShowAdminRegister(false); setShowAdminLogin(true); };

  // Login success handler - goes to subscription page
  const handleLoginSuccess = () => {
    setShowLogin(false);
    setShowSubscriptionPage(true);
    setIsLoggedIn(true);
  };

  // Subscribe handler
  const handleSubscribe = (planId) => {
    console.log('Subscribed to plan:', planId);
    setShowSubscriptionPage(false);
    setCurrentPage('home');
  };

  // Navigate to profile from subscription page
  const handleNavigateToProfile = () => {
    setShowSubscriptionPage(false);
    setCurrentPage('profile');
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowSubscriptionPage(false);
    setCurrentPage('home');
    localStorage.removeItem('userProfile');
  };

  // ==================== FOOTER COMPONENT ====================
  const Footer = () => (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="footer-brand">
              <img src={logo} alt="FinalHealth Logo" className="footer-logo" />
              <span>FinalHealth</span>
            </div>
            <p>Comprehensive healthcare management solutions for modern clinics</p>
          </div>
          <div>
            <h4>Quick Links</h4>
            <ul>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Home</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>About</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('features'); }}>Features</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('team'); }}>Team</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); }}>Contact</a></li>
              <li><a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('profile'); }}>Profile</a></li>
            </ul>
          </div>
          <div>
            <h4>Support</h4>
            <ul>
              <li>FAQ</li>
              <li>Help Center</li>
              <li>Privacy Policy</li>
              <li>Terms of Service</li>
            </ul>
          </div>
          <div>
            <h4>Contact Us</h4>
            <ul>
              <li>Email: support@finalhealth.com</li>
              <li>Phone: 09 920 922 8257</li>
              <li>Address: Abreeza Place, Davao City</li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© 2026 FinalHealth. All rights reserved. GROUP 1 BSCS-601</p>
        </div>
      </div>
    </footer>
  );

  // ==================== HOME PAGE ====================
  const HomePage = () => (
    <>
      <div className="hero">
        <div className="hero-bg"></div>
        <div className="container">
          <div className="free-trial-badge">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
            7 Days FREE Trial
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/>
            </svg>
          </div>
          
          <div className="hero-content">
            <div className="hero-left">
              <h1>Smart Clinic<span className="gradient-text"> Queue System</span></h1>
              <h2>Modern Queue Management for Growing Clinics</h2>
              <p>Manage patients, reduce waiting time, and improve clinic efficiency with real-time queue tracking and intelligent scheduling.</p>
              <div className="hero-buttons">
                <button className="btn-primary" onClick={handleOpenSignup}>Use Free Plan<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg></button>
                <button className="btn-secondary" onClick={handleOpenSubscription}>View Subscription</button>
              </div>
            </div>
            <div className="hero-right">
              <div className="live-card">
                <div className="card-header"><div className="header-left"><div className="pulse-dot"></div><span>Live Clinic Activity</span></div><span className="real-time-badge">Real-time</span></div>
                <div className="card-body">
                  <div className="stats-grid">
                    <div className="stat-card"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg><div className="stat-number">{liveStats.todayAppointments}</div><div className="stat-label">Today's Appointments</div></div>
                    <div className="stat-card"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg><div className="stat-number">{liveStats.totalScheduled}</div><div className="stat-label">Total Scheduled</div></div>
                  </div>
                  <div className="queue-list">
                    <div className="queue-item normal"><div className="queue-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><div className="queue-info"><div className="queue-title">Normal Queue</div><div className="queue-detail">{liveStats.normalQueue.progress} In Progress • Avg wait: {liveStats.normalQueue.avgWait} mins</div></div><div className="queue-count">{liveStats.normalQueue.waiting}<span> waiting</span></div></div>
                    <div className="queue-item priority"><div className="queue-icon"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div><div className="queue-info"><div className="queue-title">Priority Queue</div><div className="queue-detail">{liveStats.priorityQueue.progress} In Progress • Avg wait: {liveStats.priorityQueue.avgWait} mins</div></div><div className="queue-count">{liveStats.priorityQueue.waiting}<span> waiting</span></div></div>
                  </div>
                  <div className="now-serving"><div className="serving-label">Now Serving</div><div className="serving-number">Queue #{liveStats.nowServing.number}</div><div className="serving-doctor">{liveStats.nowServing.doctor}</div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );

  // ==================== ABOUT PAGE ====================
  const AboutPage = () => (
    <div className="about-page">
      <div className="about-hero">
        <div className="container">
          <div className="about-hero-content">
            <div className="floating-badge"><span className="est-year">EST.2026</span></div>
            <h1 className="about-title"><span className="title-word">FINAL</span><span className="title-word gradient">HEALTH</span></h1>
            <div className="hero-divider"></div>
            <p className="about-description">FinalHealth is a comprehensive healthcare management platform designed to streamline clinic operations, enhance patient care, and improve overall healthcare delivery across the Philippines.</p>
          </div>
        </div>
      </div>
      <div className="mission-vision">
        <div className="container">
          <div className="section-badge">Our Guiding Principles</div>
          <div className="mission-vision-grid">
            <div className="mission-card">
              <div className="card-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.5"><path d="M12 2a10 10 0 0 1 10 10c0 5.5-4 9-10 9-3.5 0-6-1.5-8-4"/><path d="M12 8v4l3 3"/><circle cx="12" cy="12" r="2"/></svg></div>
              <h2>Our Mission</h2>
              <p>To provide healthcare providers with comprehensive, user-friendly tools that streamline operations, enhance patient care, and enable data-driven decisions for better health outcomes.</p>
            </div>
            <div className="vision-card">
              <div className="card-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4-3-9s1.34-9 3-9"/></svg></div>
              <h2>Our Vision</h2>
              <p>To be the leading healthcare management platform that connects clinics, patients, and healthcare professionals in a seamless digital ecosystem across the Philippines.</p>
            </div>
          </div>
        </div>
      </div>
      <div className="core-pillars">
        <div className="container">
          <div className="pillars-header">
            <span className="pillars-subtitle">The Foundation</span>
            <h2>3 CORE PILLARS</h2>
            <div className="pillars-decoration"><span className="dot"></span><span className="dot"></span><span className="dot"></span></div>
          </div>
          <div className="pillars-grid">
            <div className="pillar-card"><div className="pillar-number">01</div><div className="pillar-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.5"><rect x="2" y="7" width="20" height="14" rx="2" ry="2"/><path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16"/></svg></div><h3>Clinic Management</h3><p>Streamline your clinic operations with our comprehensive management tools, reducing administrative burden and increasing efficiency.</p><div className="pillar-line"></div></div>
            <div className="pillar-card"><div className="pillar-number">02</div><div className="pillar-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5"><path d="M22 12h-4l-3 9-4-18-3 9H2"/></svg></div><h3>Patient Care</h3><p>Enhance patient experience with seamless appointment scheduling, secure record management, and improved communication channels.</p><div className="pillar-line"></div></div>
            <div className="pillar-card"><div className="pillar-number">03</div><div className="pillar-icon"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M12 22V12"/><path d="M9 10.5l3-1.5 3 1.5"/></svg></div><h3>Analytics & Reporting</h3><p>Make informed, data-driven decisions with comprehensive reporting and real-time analytics tailored to your clinic's needs.</p><div className="pillar-line"></div></div>
          </div>
        </div>
      </div>
      <div className="transforming-section">
        <div className="container">
          <div className="transforming-content">
            <div className="transforming-badge"><span>Making a Difference</span></div>
            <h2>TRANSFORMING HEALTHCARE DELIVERY</h2>
            <p>FinalHealth bridges the gap between healthcare providers and patients through innovative technology, creating a more efficient and accessible healthcare system for everyone.</p>
            <div className="stats-container">
              <div className="stats-badge"><div className="stats-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><div className="stats-info"><span className="stats-number">+200</span><span className="stats-label">CLINICS ONBOARD</span></div></div>
              <div className="stats-badge"><div className="stats-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83"/></svg></div><div className="stats-info"><span className="stats-number">10k+</span><span className="stats-label">PATIENTS SERVED</span></div></div>
              <div className="stats-badge"><div className="stats-icon"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M20 12v2a8 8 0 0 1-8 8H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h14z"/><circle cx="12" cy="12" r="4"/></svg></div><div className="stats-info"><span className="stats-number">98%</span><span className="stats-label">SATISFACTION RATE</span></div></div>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );

  // ==================== FEATURES PAGE ====================
  const FeaturesPage = () => {
    const [hoveredFeature, setHoveredFeature] = useState(null);

    const mainFeatures = [
      {
        id: 'essential',
        title: 'Appointment Management',
        description: 'Schedule, view, and manage patient appointments with our intuitive calendar system designed for healthcare workflows.',
        icon: 'M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z',
        badge: 'Essential',
        badgeColor: '#3B82F6',
        bgGradient: 'linear-gradient(135deg, #eff6ff 0%, #dbeafe 100%)',
        iconColor: '#3B82F6'
      },
      {
        id: 'secure',
        title: 'Patient Records & History',
        description: 'Access and update patient medical records, prescriptions, and test results with bank-level security and privacy controls.',
        icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z',
        badge: 'Secure',
        badgeColor: '#10b981',
        bgGradient: 'linear-gradient(135deg, #ecfdf5 0%, #d1fae5 100%)',
        iconColor: '#10b981'
      },
      {
        id: 'overview',
        title: 'Clinic Dashboard',
        description: 'Get a comprehensive overview of operations, schedules, and key statistics at a glance with customizable widgets.',
        icon: 'M21 16V8a2 2 0 00-1-1.73l-7-4a2 2 0 00-2 0l-7 4A2 2 0 003 8v8a2 2 0 001 1.73l7 4a2 2 0 002 0l7-4A2 2 0 0021 16z',
        badge: 'Overview',
        badgeColor: '#8b5cf6',
        bgGradient: 'linear-gradient(135deg, #f5f3ff 0%, #ede9fe 100%)',
        iconColor: '#8b5cf6'
      }
    ];

    const secondaryFeatures = [
      {
        title: 'Medical Notes & Prescriptions',
        description: 'Create comprehensive notes and generate prescriptions efficiently with templates and auto-completion features.',
        icon: 'M22 11.08V12a10 10 0 1 1-5.93-9.14',
        polyline: '22 4 12 14.01 9 11.01',
        color: '#f59e0b',
        bgColor: '#fffbeb'
      },
      {
        title: 'Doctor-Secretary Access',
        description: 'Enable seamless collaboration between doctors and administrative staff for efficient patient management.',
        icon: 'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2',
        circle: 'cx="9" cy="7" r="4"',
        path: 'd="M23 21v-2a4 4 0 0 0-3-3.87"',
        path2: 'd="M16 3.13a4 4 0 0 1 0 7.75"',
        color: '#ec4899',
        bgColor: '#fdf2f8'
      },
      {
        title: 'Reports & Analytics',
        description: 'Generate detailed reports on appointments, patient visits, and activity summaries to inform data-driven decisions.',
        icon: 'M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9',
        color: '#06b6d4',
        bgColor: '#ecfeff'
      }
    ];

    return (
      <div className="features-page-creative">
        <div className="features-hero-creative">
          <div className="features-hero-bg"></div>
          <div className="container">
            <div className="features-hero-content">
              <div className="hero-badge-features"><span>Powerful Features</span></div>
              <h1>All the Tools You Need in One Platform</h1>
              <p>Comprehensive features designed specifically for healthcare providers and clinic management</p>
            </div>
          </div>
        </div>

        <div className="features-main-container">
          <div className="container">
            <div className="features-main-grid">
              {mainFeatures.map((feature, idx) => (
                <div key={idx} className="feature-main-card" style={{ background: feature.bgGradient }}>
                  <div className="feature-badge" style={{ background: feature.badgeColor }}>{feature.badge}</div>
                  <div className="feature-main-icon" style={{ color: feature.iconColor }}>
                    <svg width="56" height="56" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d={feature.icon} />
                    </svg>
                  </div>
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <div className="feature-learn-more">
                    <span>Learn More</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="features-secondary-container">
          <div className="container">
            <div className="features-secondary-header">
              <span className="secondary-badge">Additional Features</span>
              <h2>Powerful Additional Features</h2>
              <p>Everything you need to run your clinic efficiently</p>
            </div>
            <div className="features-secondary-grid">
              {secondaryFeatures.map((feature, idx) => (
                <div key={idx} className="feature-secondary-card" style={{ background: feature.bgColor }}>
                  <div className="feature-secondary-icon" style={{ color: feature.color }}>
                    <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d={feature.icon} />
                      {feature.polyline && <polyline points={feature.polyline} />}
                      {feature.circle && <circle cx="9" cy="7" r="4" />}
                      {feature.path && <path d={feature.path} />}
                      {feature.path2 && <path d={feature.path2} />}
                    </svg>
                  </div>
                  <h4>{feature.title}</h4>
                  <p>{feature.description}</p>
                  <div className="feature-arrow">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M5 12h14M12 5l7 7-7 7"/>
                    </svg>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="features-cta-creative">
          <div className="container">
            <div className="cta-creative-content">
              <div className="cta-icon">
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5">
                  <path d="M20 12v2a8 8 0 0 1-8 8H6a2 2 0 0 1-2-2v-6a2 2 0 0 1 2-2h14z"/>
                  <circle cx="12" cy="12" r="4"/>
                </svg>
              </div>
              <h2>Ready to Transform Your Clinic?</h2>
              <p>Join thousands of healthcare providers who have streamlined their operations with our all-in-one platform.</p>
              <button className="features-cta-btn" onClick={handleOpenSignup}>
                Start Your Free Trial
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7"/>
                </svg>
              </button>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  };

  // ==================== TEAM PAGE ====================
  const TeamPage = () => {
    const [hoveredMember, setHoveredMember] = useState(null);
    
    const teamMembers = [
      {
        name: "Carl Ivan Sampan",
        role: "Team Leader & Full Stack Developer",
        description: "Leading the team with strategic oversight. Focuses on backend development while ensuring full-stack integration and system architecture.",
        gradient: "from-blue-500 to-blue-700",
        photo: carlImg,
        social: { github: "#", linkedin: "#", twitter: "#" }
      },
      {
        name: "Carl Joseph Orence",
        role: "Documentation Specialist & UI/UX Designer (Admin)",
        description: "Manages all project documentation and designs the admin panel interface using Figma, ensuring clarity and usability.",
        gradient: "from-blue-400 to-blue-600",
        photo: carljImg,
        social: { github: "#", linkedin: "#", twitter: "#" }
      },
      {
        name: "Engr. Elvi Lito Ubas",
        role: "Project Advisor & Mentor",
        description: "Guiding the team with technical expertise and industry knowledge in software engineering principles",
        gradient: "from-purple-500 to-purple-700",
        photo: teacherImg,
        social: { github: "#", linkedin: "#", twitter: "#" }
      },
      {
        name: "Mariz Esparago",
        role: "Frontend & System Design Lead",
        description: "Leads all frontend development and visual design for the entire platform, excluding backend architecture.",
        gradient: "from-blue-300 to-blue-500",
        photo: marizImg,
        social: { github: "#", linkedin: "#", twitter: "#" }
      },
      {
        name: "Elena May Olaivar",
        role: "Documentation Lead & UI/UX Designer",
        description: "Oversees all project documentation and creates system designs exclusively in Figma for the platform.",
        gradient: "from-blue-200 to-blue-400",
        photo: elenaImg,
        social: { github: "#", linkedin: "#", twitter: "#" }
      },
    ];

    return (
      <div className="team-page-creative">
        <div className="team-hero-creative">
          <div className="team-hero-bg"></div>
          <div className="container">
            <div className="team-hero-content">
              <div className="hero-badge-team"><span>Our People</span></div>
              <h1>Meet Our Team</h1>
              <p>The dedicated students and mentor behind FinalHealth, working together to revolutionize healthcare management through innovative technology solutions.</p>
            </div>
          </div>
        </div>

        <div className="team-creative-container">
          <div className="team-creative-grid one-row">
            {teamMembers.map((member, index) => (
              <div key={index} className={`team-creative-card ${hoveredMember === index ? 'hovered' : ''}`} onMouseEnter={() => setHoveredMember(index)} onMouseLeave={() => setHoveredMember(null)}>
                <div className="team-creative-image-wrapper">
                  <div className={`team-creative-image-circle ${member.role.includes('Advisor') ? 'advisor-circle' : ''}`}>
                    <img src={member.photo} alt={member.name} className="team-creative-image" onError={(e) => { e.target.style.display = "none"; e.target.nextSibling.style.display = "flex"; }} />
                    <div className={`team-creative-fallback bg-gradient-to-br ${member.gradient}`}>
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                  </div>
                  <div className="team-creative-ring"></div>
                </div>
                <div className="team-creative-info">
                  <h3 className="team-creative-name">{member.name}</h3>
                  <p className={`team-creative-role ${member.role.includes('Advisor') ? 'advisor-text' : ''}`}>{member.role}</p>
                  <p className="team-creative-desc">{member.description}</p>
                </div>
                <div className="team-creative-social">
                  <a href={member.social.github} className="social-icon-circle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/></svg></a>
                  <a href={member.social.linkedin} className="social-icon-circle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg></a>
                  <a href={member.social.twitter} className="social-icon-circle"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z"/></svg></a>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="team-footer-creative">
          <div className="team-badge-creative">
            <div className="badge-dot"></div>
            <span>BSCS 601 - Software Engineering Project</span>
          </div>
        </div>
        <Footer />
      </div>
    );
  };

  // ==================== CONTACT PAGE ====================
  const ContactPage = () => {
    const [copiedField, setCopiedField] = useState(null);

    const contactInfo = [
      { icon: "M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z", label: "Phone", value: "09 920 922 8257" },
      { icon: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z", polyline: "22,6 12,13 2,6", label: "Email", value: "support@finalhealth.com" },
      { icon: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z", circle: "12,10,3", label: "Address", value: "Suite 17, Abreaza Place, J.P. Laurel Avenue, Davao City" }
    ];

    const socialLinks = [
      { name: "Facebook", icon: "M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z", color: "#1877f2" },
      { name: "Twitter", icon: "M23 3a10.9 10.9 0 0 1-3.14 1.53 4.48 4.48 0 0 0-7.86 3v1A10.66 10.66 0 0 1 3 4s-4 9 5 13a11.64 11.64 0 0 1-7 2c9 5 20 0 20-11.5a4.5 4.5 0 0 0-.08-.83A7.72 7.72 0 0 0 23 3z", color: "#1da1f2" },
      { name: "Instagram", icon: "M22 11.08V12a10 10 0 1 1-5.93-9.14", polyline: "22 4 12 14.01 9 11.01", color: "#e4405f" },
      { name: "LinkedIn", icon: "M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z", rect: "2 9 4 12", circle: "4,4,2", color: "#0077b5" }
    ];

    const copyToClipboard = (text, field) => {
      navigator.clipboard.writeText(text);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    };

    return (
      <div className="contact-page-creative">
        <div className="contact-hero-creative">
          <div className="contact-hero-bg"></div>
          <div className="container">
            <div className="contact-hero-content">
              <div className="hero-badge"><span>Get in Touch</span></div>
              <h1>Let's Connect</h1>
              <p>We'd love to hear from you. Reach out to us anytime, and our team will get back to you within 24 hours.</p>
            </div>
          </div>
        </div>

        <div className="contact-cards-section">
          <div className="container">
            <div className="contact-cards-grid">
              {contactInfo.map((info, idx) => (
                <div key={idx} className="contact-card" onClick={() => copyToClipboard(info.value, info.label)}>
                  <div className="contact-card-icon">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d={info.icon} />
                      {info.polyline && <polyline points={info.polyline} />}
                      {info.circle && <circle cx="12" cy="10" r="3" />}
                    </svg>
                  </div>
                  <h3>{info.label}</h3>
                  <p>{info.value}</p>
                  <span className="copy-hint">{copiedField === info.label ? 'Copied!' : 'Click to copy'}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="map-social-section">
          <div className="container">
            <div className="map-social-grid">
              <div className="map-card">
                <div className="map-header"><h3>Our Location</h3><p>Visit us at our headquarters</p></div>
                <div className="map-wrapper">
                  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.945698506347!2d125.611976!3d7.064158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96d8f5b8c3e3b%3A0x5d5c3e5f5c5e5c5e!2sAbreeza%20Mall!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph" width="100%" height="300" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="FinalHealth Location"></iframe>
                  <div className="map-overlay"><div className="map-location-pin"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg><span>FinalHealth HQ</span></div></div>
                </div>
                <div className="map-directions">
                  <button className="directions-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M1 12h22M12 1l11 11-11 11"/></svg>Get Directions</button>
                  <button className="larger-map-btn"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7"/></svg>View Larger Map</button>
                </div>
              </div>
              <div className="social-card">
                <div className="social-header"><h3>Connect With Us</h3><p>Follow us on social media for updates and news</p></div>
                <div className="social-links-grid">
                  {socialLinks.map((social, idx) => (
                    <a key={idx} href="#" className="social-link" style={{ '--social-color': social.color }}>
                      <div className="social-icon"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"><path d={social.icon} />{social.polyline && <polyline points={social.polyline} />}{social.rect && <rect x="2" y="9" width="4" height="12" />}{social.circle && <circle cx="4" cy="4" r="2" />}</svg></div>
                      <span>{social.name}</span>
                      <svg className="arrow-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M5 12h14M12 5l7 7-7 7"/></svg>
                    </a>
                  ))}
                </div>
                <div className="business-hours"><h4>Business Hours</h4><div className="hours-list"><div className="hour-item"><span>Monday - Friday</span><span>8:00 AM - 6:00 PM</span></div><div className="hour-item"><span>Saturday</span><span>9:00 AM - 4:00 PM</span></div><div className="hour-item"><span>Sunday</span><span>Closed</span></div></div></div>
              </div>
            </div>
          </div>
        </div>

        <div className="newsletter-section">
          <div className="container">
            <div className="newsletter-card">
              <div className="newsletter-icon"><svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg></div>
              <h3>Subscribe to Our Newsletter</h3>
              <p>Get the latest updates, healthcare tips, and exclusive offers straight to your inbox.</p>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Enter your email address" />
                <button type="submit">Subscribe</button>
              </form>
              <p className="newsletter-note">No spam, unsubscribe anytime.</p>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  };

  return (
    <div className="app">
      {/* Modals */}
      {showSignup && <SignupModal onClose={handleCloseSignup} onSwitchToLogin={handleSwitchToLogin} />}
      {showSubscription && <SubscriptionModal onClose={handleCloseSubscription} />}
      {showLogin && <LoginModal onClose={handleCloseLogin} onSwitchToSignup={handleSwitchToSignup} onSwitchToAdminLogin={handleOpenAdminLogin} onLoginSuccess={handleLoginSuccess} />}
      {showAdminLogin && <AdminLoginModal onClose={handleCloseAdminLogin} onSwitchToAdminRegister={handleOpenAdminRegister} />}
      {showAdminRegister && <AdminRegisterModal onClose={handleCloseAdminRegister} onSwitchToAdminLogin={handleSwitchToAdminLogin} />}
      
      {/* Subscription Page after login - FIXED with onNavigateToProfile */}
      {showSubscriptionPage && (
        <SubscriptionPage 
          onSubscribe={handleSubscribe} 
          onLogout={handleLogout} 
          onNavigateToProfile={handleNavigateToProfile}
        />
      )}

      {/* Navigation - Only show when not on subscription page */}
      {!showSubscriptionPage && (
        <nav className="navbar">
          <div className="nav-container">
            <div className="nav-brand">
              <img src={logo} alt="FinalHealth Logo" className="logo-image" />
              <span className="logo-text">FinalHealth</span>
            </div>
            <div className={`nav-links ${isMenuOpen ? 'active' : ''}`}>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('home'); }}>Home</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('about'); }}>About</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('features'); }}>Features</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('team'); }}>Team</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('contact'); }}>Contact Us</a>
              <a href="#" onClick={(e) => { e.preventDefault(); setCurrentPage('profile'); }}>Profile</a>
              <div className="nav-buttons">
                <button className="btn-login" onClick={handleOpenLogin}>Login</button>
                <button className="btn-signup" onClick={handleOpenSignup}>Create Account</button>
              </div>
            </div>
            <button className="mobile-menu-btn" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </nav>
      )}

      {/* Page Content - Only show when not on subscription page */}
      {!showSubscriptionPage && (
        <>
          {currentPage === 'home' && <HomePage />}
          {currentPage === 'about' && <AboutPage />}
          {currentPage === 'features' && <FeaturesPage />}
          {currentPage === 'team' && <TeamPage />}
          {currentPage === 'contact' && <ContactPage />}
          {currentPage === 'profile' && <ProfilePage onLogout={handleLogout} />}
        </>
      )}
    </div>
  );
};

export default App;