import React, { useState, useEffect } from 'react';
import './App.css';
import logo from './assets/logo.png';
import SignupModal from './SignupModal';
import SubscriptionModal from './SubscriptionModal';
import LoginModal from './LoginModal';
import AdminLoginModal from './AdminLoginModal';
import AdminRegisterModal from './AdminRegisterModal';
import SubscriptionPage from './SubscriptionPage';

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
    // After subscription, you can redirect to home or dashboard
    setShowSubscriptionPage(false);
    setCurrentPage('home');
  };

  // Logout handler
  const handleLogout = () => {
    setIsLoggedIn(false);
    setShowSubscriptionPage(false);
    setCurrentPage('home');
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
  const FeaturesPage = () => (
    <div className="features-page">
      <div className="features-hero">
        <div className="container">
          <h1>All the Tools You Need in One Platform</h1>
          <p>Comprehensive features designed specifically for healthcare providers and clinic management</p>
        </div>
      </div>
      <div className="features-grid-main">
        <div className="container">
          <div className="features-categories">
            <div className="feature-category essential">
              <div className="category-badge">Essential</div>
              <div className="category-content">
                <div className="feature-icon-large"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#3B82F6" strokeWidth="1.5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg></div>
                <h3>Appointment Management</h3>
                <p>Schedule, view, and manage patient appointments with our intuitive calendar system designed for healthcare workflows.</p>
              </div>
            </div>
            <div className="feature-category secure">
              <div className="category-badge">Secure</div>
              <div className="category-content">
                <div className="feature-icon-large"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#10b981" strokeWidth="1.5"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>
                <h3>Patient Records & History</h3>
                <p>Access and update patient medical records, prescriptions, and test results with bank-level security and privacy controls.</p>
              </div>
            </div>
            <div className="feature-category overview">
              <div className="category-badge">Overview</div>
              <div className="category-content">
                <div className="feature-icon-large"><svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="#8b5cf6" strokeWidth="1.5"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><path d="M12 22V12"/><path d="M9 10.5l3-1.5 3 1.5"/></svg></div>
                <h3>Clinic Dashboard</h3>
                <p>Get a comprehensive overview of operations, schedules, and key statistics at a glance with customizable widgets.</p>
              </div>
            </div>
          </div>
          <div className="features-secondary">
            <h2>Powerful Additional Features</h2>
            <div className="secondary-grid">
              <div className="secondary-card"><div className="secondary-icon efficient"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#f59e0b" strokeWidth="1.5"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg></div><h4>Medical Notes & Prescriptions</h4><p>Create comprehensive notes and generate prescriptions efficiently with templates and auto-completion features.</p></div>
              <div className="secondary-card"><div className="secondary-icon collaborative"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#ec4899" strokeWidth="1.5"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg></div><h4>Doctor-Secretary Access</h4><p>Enable seamless collaboration between doctors and administrative staff for efficient patient management.</p></div>
              <div className="secondary-card"><div className="secondary-icon insights"><svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="#06b6d4" strokeWidth="1.5"><path d="M21 12a9 9 0 0 1-9 9m9-9a9 9 0 0 0-9-9m9 9H3m9 9a9 9 0 0 1-9-9m9 9c1.66 0 3-4 3-9s-1.34-9-3-9m0 18c-1.66 0-3-4-3-9s1.34-9 3-9"/></svg></div><h4>Reports & Analytics</h4><p>Generate detailed reports on appointments, patient visits, and activity summaries to inform data-driven decisions.</p></div>
            </div>
          </div>
          <div className="features-cta">
            <h2>Ready to Transform Your Clinic?</h2>
            <p>Join thousands of healthcare providers who have streamlined their operations with our all-in-one platform.</p>
            <button className="features-start-btn" onClick={handleOpenSignup}>Start Your Free Trial</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );

  // ==================== TEAM PAGE ====================
  const TeamPage = () => {
    const teamMembers = [
      {
        name: "Carl Ivan Sampan",
        role: "Team Leader & Full Stack Developer",
        description: "Leading the team with strategic oversight. Focuses on backend development while ensuring full-stack integration and system architecture.",
        gradient: "from-blue-500 to-blue-700",
        photo: carlImg,
      },
      {
        name: "Carl Joseph Orence",
        role: "Documentation Specialist & UI/UX Designer (Admin)",
        description: "Manages all project documentation and designs the admin panel interface using Figma, ensuring clarity and usability.",
        gradient: "from-blue-400 to-blue-600",
        photo: carljImg,
      },
      {
        name: "Engr. Elvi Lito Ubas",
        role: "Project Advisor & Mentor",
        description: "Guiding the team with technical expertise and industry knowledge in software engineering principles",
        gradient: "from-purple-500 to-purple-700",
        photo: teacherImg,
      },
      {
        name: "Mariz Esparago",
        role: "Frontend & System Design Lead",
        description: "Leads all frontend development and visual design for the entire platform, excluding backend architecture.",
        gradient: "from-blue-300 to-blue-500",
        photo: marizImg,
      },
      {
        name: "Elena May Olaivar",
        role: "Documentation Lead & UI/UX Designer",
        description: "Oversees all project documentation and creates system designs exclusively in Figma for the platform.",
        gradient: "from-blue-200 to-blue-400",
        photo: elenaImg,
      },
    ];

    return (
      <div className="team-page-modern">
        <div className="team-container">
          <h2 className="team-title">Meet Our Team</h2>
          <p className="team-subtitle">
            The dedicated students and mentor behind FinalHealth, working together
            to revolutionize healthcare management through innovative technology solutions
          </p>

          <div className="team-grid-modern">
            {teamMembers.map((member, index) => (
              <div key={index} className="team-card-modern">
                <div className="team-avatar-wrapper">
                  <div className="team-avatar">
                    <img
                      src={member.photo}
                      alt={member.name}
                      className="team-avatar-img"
                      onError={(e) => {
                        e.target.style.display = "none";
                      }}
                    />
                    <div className={`team-avatar-fallback bg-gradient-to-br ${member.gradient}`}>
                      {member.name.split(" ").map((n) => n[0]).join("")}
                    </div>
                  </div>
                  <div className={`team-avatar-border ${member.role.includes("Advisor") ? "advisor-border" : ""}`}></div>
                </div>

                <h3 className="team-member-name">{member.name}</h3>
                <p className={`team-member-role ${member.role.includes("Advisor") ? "advisor-role" : ""}`}>
                  {member.role}
                </p>
                <p className="team-member-desc">
                  {member.description}
                </p>
              </div>
            ))}
          </div>

          <div className="team-footer-modern">
            <div className="team-badge">
              <div className="team-pulse-dot"></div>
              <span>BSCS 601 - Software Engineering Project</span>
            </div>
          </div>
        </div>
        <Footer />
      </div>
    );
  };

  // ==================== CONTACT PAGE ====================
  const ContactPage = () => (
    <div className="contact-page">
      <div className="contact-hero">
        <div className="container">
          <h1>FinalHealth Headquarters</h1>
          <div className="contact-address-badge">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>
            <span>Suite 17, Abreaza Place, J.P. Laurel Avenue, Davao City, 8000 Davao del Sur, Philippines</span>
          </div>
          <div className="contact-info-row">
            <div className="contact-info-item"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.362 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.338 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg><span>09 920 922 8257</span></div>
            <div className="contact-info-item"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg><span>support@finalhealth.com</span></div>
          </div>
          <div className="map-controls">
            <span>Use 'ctrl + scroll' to zoom the map</span>
            <div className="map-buttons"><button className="map-btn">DIRECTIONS</button><button className="map-btn">VIEW LARGER MAP</button></div>
          </div>
        </div>
      </div>
      <div className="map-container">
        <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.945698506347!2d125.611976!3d7.064158!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x32f96d8f5b8c3e3b%3A0x5d5c3e5f5c5e5c5e!2sAbreeza%20Mall!5e0!3m2!1sen!2sph!4v1700000000000!5m2!1sen!2sph" width="100%" height="400" style={{ border: 0 }} allowFullScreen="" loading="lazy" referrerPolicy="no-referrer-when-downgrade" title="FinalHealth Location"></iframe>
        <div className="map-overlay-info"><div className="map-location-card"><strong>FINALHEALTH</strong><span>Davao City, Davao del Sur • Healthcare Management Solutions</span></div></div>
      </div>
      <Footer />
    </div>
  );

  return (
    <div className="app">
      {/* Modals */}
      {showSignup && <SignupModal onClose={handleCloseSignup} onSwitchToLogin={handleSwitchToLogin} />}
      {showSubscription && <SubscriptionModal onClose={handleCloseSubscription} />}
      {showLogin && <LoginModal onClose={handleCloseLogin} onSwitchToSignup={handleSwitchToSignup} onSwitchToAdminLogin={handleOpenAdminLogin} onLoginSuccess={handleLoginSuccess} />}
      {showAdminLogin && <AdminLoginModal onClose={handleCloseAdminLogin} onSwitchToAdminRegister={handleOpenAdminRegister} />}
      {showAdminRegister && <AdminRegisterModal onClose={handleCloseAdminRegister} onSwitchToAdminLogin={handleSwitchToAdminLogin} />}
      
      {/* Subscription Page after login */}
      {showSubscriptionPage && <SubscriptionPage onSubscribe={handleSubscribe} onLogout={handleLogout} />}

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
        </>
      )}
    </div>
  );
};

export default App;