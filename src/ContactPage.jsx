// ContactPage.jsx (Simple Version)
import React, { useState } from 'react';
import { Mail, Phone, MapPin, Clock, Send } from 'lucide-react';

const ContactPage = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [status, setStatus] = useState('idle');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setStatus('sending');
    
    // Simulate sending
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 3000);
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Contact Us</h1>
        <p style={styles.subtitle}>We'd love to hear from you! Reach out to us anytime.</p>
      </div>

      <div style={styles.content}>
        {/* Contact Information Cards */}
        <div style={styles.cardGrid}>
          <div style={styles.card}>
            <Mail size={24} style={styles.cardIcon} />
            <h3 style={styles.cardTitle}>Email</h3>
            <p style={styles.cardText}>vectaacare@gmail.com</p>
            <p style={styles.cardSubtext}>We'll respond within 24 hours</p>
          </div>

          <div style={styles.card}>
            <Phone size={24} style={styles.cardIcon} />
            <h3 style={styles.cardTitle}>Phone</h3>
            <p style={styles.cardText}>91 72xxx xx350</p>
            <p style={styles.cardSubtext}>24/7</p>
          </div>

          <div style={styles.card}>
            <MapPin size={24} style={styles.cardIcon} />
            <h3 style={styles.cardTitle}>Address</h3>
            <p style={styles.cardText}>VectaCare</p>
            <p style={styles.cardSubtext}>Samrat Chowk Sol</p>
          </div>

          <div style={styles.card}>
            <Clock size={24} style={styles.cardIcon} />
            <h3 style={styles.cardTitle}>Response Time</h3>
            <p style={styles.cardText}>Quick Response</p>
            <p style={styles.cardSubtext}>Average 2-4 hours</p>
          </div>
        </div>

        {/* Contact Form */}
        <div style={styles.formContainer}>
          <h2 style={styles.formTitle}>Send us a Message</h2>
          <form onSubmit={handleSubmit} style={styles.form}>
            <div style={styles.formRow}>
              <div style={styles.formGroup}>
                <label style={styles.label}>Full Name</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  style={styles.input}
                  required
                />
              </div>
              <div style={styles.formGroup}>
                <label style={styles.label}>Email Address</label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  style={styles.input}
                  required
                />
              </div>
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Subject</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="How can we help?"
                style={styles.input}
                required
              />
            </div>
            
            <div style={styles.formGroup}>
              <label style={styles.label}>Message</label>
              <textarea
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                rows="5"
                style={styles.textarea}
                required
              />
            </div>
            
            <button 
              type="submit" 
              style={{
                ...styles.submitBtn,
                opacity: status === 'sending' ? 0.7 : 1,
                cursor: status === 'sending' ? 'not-allowed' : 'pointer'
              }}
              disabled={status === 'sending'}
            >
              <Send size={18} style={styles.btnIcon} />
              {status === 'sending' ? 'Sending...' : 'Send Message'}
            </button>

            {status === 'sent' && (
              <p style={{ color: '#059669', marginTop: '12px', fontWeight: '500' }}>
                ✓ Message sent successfully! We'll get back to you soon.
              </p>
            )}
          </form>
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: {
    padding: '32px',
    maxWidth: '1000px',
    margin: '0 auto',
    fontFamily: 'sans-serif',
    background: '#f5f5f5',
    minHeight: '100vh'
  },
  header: {
    marginBottom: '32px',
    textAlign: 'center'
  },
  title: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  subtitle: {
    color: '#64748b',
    margin: '8px 0 0 0',
    fontSize: '1rem'
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px'
  },
  cardGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px'
  },
  card: {
    background: '#fff',
    padding: '24px',
    borderRadius: '16px',
    textAlign: 'center',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e2e8f0',
    transition: 'transform 0.2s, box-shadow 0.2s'
  },
  cardIcon: {
    color: '#059669',
    marginBottom: '12px'
  },
  cardTitle: {
    fontSize: '1rem',
    fontWeight: '600',
    color: '#0f172a',
    margin: '0 0 8px 0'
  },
  cardText: {
    fontSize: '0.95rem',
    color: '#334155',
    margin: '0',
    fontWeight: '500'
  },
  cardSubtext: {
    fontSize: '0.85rem',
    color: '#94a3b8',
    margin: '4px 0 0 0'
  },
  formContainer: {
    background: '#fff',
    padding: '32px',
    borderRadius: '16px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
    border: '1px solid #e2e8f0'
  },
  formTitle: {
    fontSize: '1.2rem',
    fontWeight: '700',
    color: '#0f172a',
    margin: '0 0 24px 0'
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px'
  },
  formRow: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '16px'
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  label: {
    fontSize: '0.85rem',
    fontWeight: '600',
    color: '#475569'
  },
  input: {
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    outline: 'none',
    transition: 'border-color 0.2s, box-shadow 0.2s'
  },
  textarea: {
    padding: '10px 12px',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    fontSize: '0.95rem',
    outline: 'none',
    fontFamily: 'sans-serif',
    resize: 'vertical',
    transition: 'border-color 0.2s, box-shadow 0.2s'
  },
  submitBtn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    backgroundColor: '#059669',
    color: '#fff',
    border: 'none',
    padding: '12px 24px',
    borderRadius: '12px',
    fontWeight: '600',
    fontSize: '0.95rem',
    cursor: 'pointer',
    transition: 'all 0.2s',
    marginTop: '8px'
  },
  btnIcon: {
    display: 'inline'
  }
};

export default ContactPage;