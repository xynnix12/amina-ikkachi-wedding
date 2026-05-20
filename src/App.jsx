import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './App.css';

function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [rsvpStatus, setRsvpStatus] = useState('idle'); // idle, submitting, success

  // Handle scroll for navbar
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    setRsvpStatus('submitting');
    // Simulate API call
    setTimeout(() => {
      setRsvpStatus('success');
    }, 1500);
  };

  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="app-wrapper">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="nav-container">
          <div className="nav-logo script-text" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth'})}>A&I</div>
          <div className="nav-links">
            <button onClick={() => scrollToSection('story')} className="nav-link">Our Story</button>
            <button onClick={() => scrollToSection('details')} className="nav-link">Details</button>
            <button onClick={() => scrollToSection('rsvp')} className="nav-link nav-btn">RSVP</button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section" id="home">
        <motion.div 
          className="hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: "easeOut" }}
        >
          <div className="hero-subtitle">We Are Getting Married</div>
          <h1 className="hero-title script-text">Amina & Ikkachi</h1>
          <div className="hero-date">December 15th, 2026</div>
          <motion.button 
            className="btn hero-btn"
            onClick={() => scrollToSection('rsvp')}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            RSVP Now
          </motion.button>
        </motion.div>
        
        {/* Scroll indicator */}
        <motion.div 
          className="scroll-indicator"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          onClick={() => scrollToSection('story')}
        >
          ↓
        </motion.div>
      </section>

      {/* Story Section */}
      <section className="story-section" id="story">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1 }}
          >
            <h2 className="section-title script-text">Our Story</h2>
            <div className="story-content">
              <p>
                It all started with a simple hello, and from that moment, our lives were forever changed. 
                Through laughter, adventures, and quiet moments, we found in each other a best friend, 
                a partner in crime, and a soulmate.
              </p>
              <p>
                As we take this next big step together, we couldn't be more excited to celebrate our love 
                with the people who mean the most to us. Join us as we say "I do" and begin our forever.
              </p>
            </div>
            
            {/* Interactive Photo Gallery placeholder */}
            <div className="gallery-preview">
              <motion.div className="gallery-item" whileHover={{ scale: 1.05, rotate: -2 }} transition={{ type: "spring" }}>
                <img src="https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80&w=400" alt="Couple" />
              </motion.div>
              <motion.div className="gallery-item" whileHover={{ scale: 1.05, rotate: 2 }} transition={{ type: "spring" }}>
                <img src="https://images.unsplash.com/photo-1522673607200-164d1b6ce486?auto=format&fit=crop&q=80&w=400" alt="Rings" />
              </motion.div>
              <motion.div className="gallery-item" whileHover={{ scale: 1.05, rotate: -1 }} transition={{ type: "spring" }}>
                <img src="https://images.unsplash.com/photo-1606800052052-a08af7148866?auto=format&fit=crop&q=80&w=400" alt="Holding Hands" />
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Details Section */}
      <section className="details-section" id="details">
        <div className="container">
          <motion.h2 
            className="section-title script-text"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
          >
            When & Where
          </motion.h2>
          
          <div className="details-grid">
            <motion.div 
              className="detail-card interactive-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.4 }}
            >
              <div className="detail-icon">📅</div>
              <h3>The Date</h3>
              <p>Saturday, December 15th, 2026</p>
              <p>Ceremony at 4:00 PM</p>
              <p>Reception to follow</p>
            </motion.div>
            
            <motion.div 
              className="detail-card interactive-card"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10, boxShadow: "0 15px 30px rgba(0,0,0,0.1)" }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <div className="detail-icon">🏰</div>
              <h3>The Venue</h3>
              <p>The Grand Estate</p>
              <p>123 Wedding Boulevard</p>
              <p>Love City, ST 12345</p>
              <br/>
              <motion.a 
                href="#map" 
                className="btn outline-btn" 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View Map
              </motion.a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* RSVP Section */}
      <section className="rsvp-section" id="rsvp">
        <div className="container">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="section-title script-text">RSVP</h2>
            <div className="rsvp-form-container">
              <AnimatePresence mode="wait">
                {rsvpStatus === 'success' ? (
                  <motion.div 
                    key="success"
                    className="success-message"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <h3>Thank you!</h3>
                    <p>Your RSVP has been successfully received. We can't wait to celebrate with you!</p>
                    <button className="btn" onClick={() => setRsvpStatus('idle')} style={{marginTop: '1rem'}}>
                      Submit Another
                    </button>
                  </motion.div>
                ) : (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                  >
                    <p className="text-center" style={{ marginBottom: '2rem' }}>Please respond by November 1st, 2026</p>
                    <form onSubmit={handleRsvpSubmit} className="rsvp-form">
                      <div className="form-group">
                        <label className="form-label">Full Name(s)</label>
                        <input type="text" className="form-input" placeholder="John & Jane Doe" required />
                      </div>
                      <div className="form-group">
                        <label className="form-label">Will you attend?</label>
                        <select className="form-input" required>
                          <option value="">Please Select</option>
                          <option value="yes">Joyfully Accept</option>
                          <option value="no">Regretfully Decline</option>
                        </select>
                      </div>
                      <div className="form-group">
                        <label className="form-label">Dietary Restrictions / Notes</label>
                        <textarea className="form-input" rows="3" placeholder="Any allergies or special requests?"></textarea>
                      </div>
                      <div className="text-center">
                        <motion.button 
                          type="submit" 
                          className="btn"
                          disabled={rsvpStatus === 'submitting'}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                        >
                          {rsvpStatus === 'submitting' ? 'Sending...' : 'Send RSVP'}
                        </motion.button>
                      </div>
                    </form>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-names script-text">Amina & Ikkachi</div>
          <p>We can't wait to celebrate with you!</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
