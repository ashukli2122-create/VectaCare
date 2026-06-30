import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

export default function VisitPage() {
  // Navigation & Notification State
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState('home');
  const [flashMessage, setFlashMessage] = useState(null);

  // Clear flash message after 5 seconds automatically
  useEffect(() => {
    if (flashMessage) {
      const timer = setTimeout(() => setFlashMessage(null), 5000);
      return () => clearTimeout(timer);
    }
  }, [flashMessage]);

  // Simulated Form Submission for Sign In
  const handleSignInSubmit = (e) => {
    e.preventDefault();
    setFlashMessage("Demo only: hook this form up to your auth backend to make Sign In functional.");
  };

  return (
    <>
      {/* Dynamic Style Injection to match Python templates exactly */}
      <style>{`
        :root {
          --bg-gradient: linear-gradient(135deg, #ffffff 0%, #f2fdf5 55%, #e6fcf0 100%);
          --primary-green: #10b981;
          --primary-green-bright: #34d399;
          --primary-green-deep: #065f46;
          
          --text-main: #1e293b;
          --text-muted: #475569;

          --glass-bg: rgba(255, 255, 255, 0.8);
          --glass-border: rgba(16, 185, 129, 0.25);
          --glass-shadow: 0 8px 32px rgba(16, 185, 129, 0.05);

          --border-radius-sm: 8px;
          --border-radius-md: 16px;
          --border-radius-lg: 30px;

          --transition-speed: 0.3s;
          --font-main: 'Inter', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        * { box-sizing: border-box; margin: 0; padding: 0; font-family: var(--font-main); }

        body {
          background: var(--bg-gradient);
          background-attachment: fixed;
          color: var(--text-main);
          min-height: 100vh;
          display: flex;
          flex-direction: column;
          overflow-x: hidden;
          line-height: 1.6;
        }

        /* NAVIGATION */
        nav {
          background: var(--primary-green);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          padding: 1.1rem 4%;
          display: flex;
          justify-content: space-between;
          align-items: center;
          border-bottom: 1px solid var(--primary-green-bright);
          position: sticky;
          top: 0;
          z-index: 1000;
          box-shadow: 0 4px 20px rgba(16, 185, 129, 0.15);
        }

        .logo {
          font-size: 1.5rem;
          font-weight: 800;
          color: #ffffff;
          text-decoration: none;
          display: flex;
          align-items: center;
          gap: 10px;
          letter-spacing: 0.5px;
          cursor: pointer;
          background: none;
          border: none;
        }

        /* LAYOUT */
        .main-wrapper { flex: 1; display: flex; flex-direction: column; width: 100%; }
        .container { flex: 1; padding: 3rem 5%; max-width: 1600px; margin: 0 auto; width: 100%; }

        .glass-card {
          background: var(--glass-bg);
          backdrop-filter: blur(14px);
          -webkit-backdrop-filter: blur(14px);
          border: 1px solid var(--glass-border);
          border-radius: var(--border-radius-md);
          padding: 2.5rem;
          box-shadow: var(--glass-shadow);
        }

        /* TYPOGRAPHY */
        h1, h2, h3, h4 { margin-bottom: 1.2rem; color: var(--primary-green-deep); font-weight: 700; }
        p { margin-bottom: 1rem; color: var(--text-muted); }

        /* BUTTONS */
        .btn-glow {
          background: var(--primary-green);
          color: #ffffff;
          border: 2px solid var(--primary-green);
          padding: 1rem 2rem;
          border-radius: var(--border-radius-lg);
          cursor: pointer;
          font-size: 1.02rem;
          font-weight: 700;
          transition: all var(--transition-speed) ease;
          letter-spacing: 0.5px;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          box-shadow: 0 4px 15px rgba(16, 185, 129, 0.2);
        }
        .btn-glow:hover {
          background: var(--primary-green-bright);
          border-color: var(--primary-green-bright);
          box-shadow: 0 8px 24px rgba(52, 211, 153, 0.4);
          transform: translateY(-2px);
        }

        /* ALERTS */
        .alert {
          padding: 1.1rem 1.4rem;
          border-radius: var(--border-radius-sm);
          margin-bottom: 2rem;
          background: rgba(52, 211, 153, 0.15);
          border: 1px solid var(--primary-green);
          color: var(--primary-green-deep);
          display: flex;
          align-items: center;
          gap: 12px;
          font-size: 1rem;
        }

        /* FOOTER */
        footer {
          background: rgba(255, 255, 255, 0.9);
          padding: 1.8rem;
          text-align: center;
          border-top: 1px solid var(--glass-border);
          color: var(--text-muted);
          margin-top: auto;
          font-size: 0.9rem;
        }

        /* HOME SPECIFIC STYLES */
        .hero-layout {
          display: grid;
          grid-template-columns: 1.2fr 0.8fr;
          gap: 5rem;
          align-items: center;
          padding: 2rem 0 4rem 0;
        }

        .hero-image-container {
          width: 100%;
          height: 500px;
          border-radius: var(--border-radius-md);
          overflow: hidden;
          box-shadow: 0 15px 40px rgba(16, 185, 129, 0.1);
          border: 1px solid var(--glass-border);
          background: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .hero-image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
        }

        /* HORIZONTAL SECTION STYLES */
        .horizontal-section {
          width: 100%;
          background: rgba(236, 253, 245, 0.5);
          border-top: 2px solid var(--glass-border);
          border-bottom: 2px solid var(--glass-border);
          padding: 4rem 0;
          margin-top: 2rem;
          position: relative;
          overflow: hidden;
        }

        .horizontal-title {
          text-align: center;
          font-size: 2.1rem;
          margin-bottom: 3rem;
          color: var(--primary-green-deep);
        }
        .horizontal-title i { color: var(--primary-green); margin-right: 12px; }

        .horizontal-scroll-container { width: 100%; overflow: hidden; position: relative; }

        .fade-left {
          position: absolute; top: 0; bottom: 0; left: 0; width: 100px;
          background: linear-gradient(to right, #f2fdf5, transparent);
          z-index: 10; pointer-events: none;
        }
        .fade-right {
          position: absolute; top: 0; bottom: 0; right: 0; width: 100px;
          background: linear-gradient(to left, #f2fdf5, transparent);
          z-index: 10; pointer-events: none;
        }

        .scroll-track-horiz {
          display: flex;
          gap: 2rem;
          width: calc(350px * 10 + 2rem * 10);
          animation: scrollHorizontal 30s linear infinite;
          padding-left: 2rem;
        }
        .scroll-track-horiz:hover { animation-play-state: paused; }

        .scroll-track-horiz img {
          width: 350px;
          height: 250px;
          object-fit: cover;
          border-radius: 15px;
          border: 2px solid rgba(16, 185, 129, 0.15);
          box-shadow: 0 10px 25px rgba(16, 185, 129, 0.08);
          transition: transform 0.4s ease, border 0.4s ease;
          flex-shrink: 0;
        }
        .scroll-track-horiz img:hover {
          transform: translateY(-8px) scale(1.04);
          border-color: var(--primary-green);
          box-shadow: 0 15px 35px rgba(16, 185, 129, 0.25);
        }

        @keyframes scrollHorizontal {
          0% { transform: translateX(0); }
          100% { transform: translateX(calc(-50% - 1rem)); }
        }

        @media (max-width: 1000px) {
          .hero-layout { grid-template-columns: 1fr !important; text-align: center; }
          .hero-image-container { height: 300px; }
        }
      `}</style>

      {/* Global External Asset Preload Links */}
      <link href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.0.0/css/all.min.css" rel="stylesheet" />
      <link href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap" rel="stylesheet" />

      {/* NAVIGATION BAR */}
      <nav>
        <button onClick={() => setCurrentPage('home')} class="logo">
          <i class="fas fa-plus-square"></i> VectaCare
        </button>
      </nav>

      <div class="main-wrapper">
        <div class="container">
          {/* FLASH MESSAGES */}
          {flashMessage && (
            <div class="alert">
              <i class="fas fa-info-circle" style={{ fontSize: '1.3rem' }}></i> 
              {flashMessage}
            </div>
          )}

          {/* PAGE ROUTING DISPATCHER */}
          {currentPage === 'home' && (
            <div class="hero-layout">
              <div class="hero-text">
                <div style={{ display: 'inline-block', padding: '1.2rem', background: 'rgba(16, 185, 129, 0.12)', borderRadius: '50%', marginBottom: '2rem', border: '1px solid var(--glass-border)' }}>
                  <i class="fas fa-heartbeat" style={{ fontSize: '3.5rem', color: 'var(--primary-green)' }}></i>
                </div>
                <h1 style={{ fontSize: '3.2rem', lineHeight: '1.2' }}>Next-Generation<br /><span style={{ color: 'var(--primary-green)' }}>Health Intelligence</span></h1>
                <p style={{ fontSize: '1.2rem', marginBottom: '3rem', lineHeight: '1.8', maxWidth: '90%' }}>
                  Lumina is your personal health command center. Track vitals in real-time, manage medication schedules,
                  analyze sleep quality, and monitor fitness progress through a clean, data-driven interface.
                </p>
                <div class="btn-container" style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap' }}>
                  <button 
                    onClick={() => navigate('/login')} 
                    class="btn-glow"
                  >
                    Get Started <i class="fas fa-arrow-right"></i>
                  </button>
                </div>

                <div style={{ marginTop: '3.5rem', display: 'flex', gap: '2.5rem', borderTop: '1px solid var(--glass-border)', paddingTop: '2rem' }}>
                  <div>
                    <h4 style={{ color: 'var(--primary-green-deep)', fontSize: '1.9rem', marginBottom: '0' }}>24/7</h4>
                    <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Monitoring</p>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--primary-green-deep)', fontSize: '1.9rem', marginBottom: '0' }}>100%</h4>
                    <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Secure Data</p>
                  </div>
                  <div>
                    <h4 style={{ color: 'var(--primary-green-deep)', fontSize: '1.9rem', marginBottom: '0' }}>360&deg;</h4>
                    <p style={{ fontSize: '0.85rem', textTransform: 'uppercase', letterSpacing: '0.5px' }}>Health View</p>
                  </div>
                </div>
              </div>

              {/* Right side - Image container */}
              <div class="hero-image-container">
                <img 
                  src="/img/Copilot_20260630_111100.png" 
                  alt="Health Intelligence" 
                />
              </div>
            </div>
          )}

          {currentPage === 'signin' && (
            <div style={{ maxWidth: '440px', margin: '2rem auto' }}>
              <div class="glass-card">
                <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                  <i class="fas fa-user-circle" style={{ fontSize: '3rem', color: 'var(--primary-green)' }}></i>
                  <h2 style={{ marginTop: '1rem' }}>Welcome Back</h2>
                  <p>Sign in to access your Lumina Health dashboard.</p>
                </div>

                <form onSubmit={handleSignInSubmit}>
                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Email</label>
                  <input type="text" name="email" placeholder="you@example.com" required
                    style={{ width: '100%', padding: '1rem', marginBottom: '1.4rem', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-sm)', background: 'rgba(255,255,255,0.8)', outline: 'none', fontSize: '1rem' }} />

                  <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600, color: 'var(--text-muted)', fontSize: '0.9rem', textTransform: 'uppercase' }}>Password</label>
                  <input type="password" name="password" placeholder="••••••••" required
                    style={{ width: '100%', padding: '1rem', marginBottom: '1.8rem', border: '1px solid var(--glass-border)', borderRadius: 'var(--border-radius-sm)', background: 'rgba(255,255,255,0.8)', outline: 'none', fontSize: '1rem' }} />

                  <button type="submit" class="btn-glow" style={{ width: '100%' }}>
                    <i class="fas fa-sign-in-alt"></i> Sign In
                  </button>
                </form>

                <p style={{ textAlign: 'center', marginTop: '1.8rem', fontSize: '0.9rem' }}>
                  <button onClick={() => setCurrentPage('home')} style={{ color: 'var(--primary-green-deep)', background: 'none', border: 'none', decoration: 'none', fontWeight: 600, cursor: 'pointer' }}>
                    &larr; Back to Home
                  </button>
                </p>
              </div>
            </div>
          )}
        </div>

        {/* BOTTOM CONTENT (Only rendered on the Home layout) */}
        {currentPage === 'home' && (
          <div class="horizontal-section" id="facilities">
            <h2 class="horizontal-title"><i class="fas fa-hospital"></i> Explore Our Facilities & Analytics</h2>

            <div class="horizontal-scroll-container">
              <div class="fade-left"></div>
              <div class="scroll-track-horiz">
                <img src="/img/hos.jpg" alt="Gallery 1" onError={(e)=>{e.target.src="/img/s1.jpg"}} />
                <img src="/img/hos1.jpg" alt="Gallery 2" onError={(e)=>{e.target.src="/img/s2.jpg"}} />
                <img src="/img/hos2.jpg" alt="Gallery 3" onError={(e)=>{e.target.src="/img/s3.jpg"}} />
                <img src="/img/hos3.jpg" alt="Gallery 4" onError={(e)=>{e.target.src="/img/s4.jpg"}} />
                <img src="/img/hos4.jpg" alt="Gallery 5" onError={(e)=>{e.target.src="/img/s5.jpg"}} />
                {/* Track duplication for seamless infinite looping */}
                <img src="/img/hos.jpg" alt="Gallery 1 Dupe" onError={(e)=>{e.target.src="/img/s1.jpg"}} />
                <img src="/img/hos1.jpg" alt="Gallery 2 Dupe" onError={(e)=>{e.target.src="/img/s2.jpg"}} />
                <img src="/img/hos2.jpg" alt="Gallery 3 Dupe" onError={(e)=>{e.target.src="/img/s3.jpg"}} />
                <img src="/img/hos3.jpg" alt="Gallery 4 Dupe" onError={(e)=>{e.target.src="/img/s4.jpg"}} />
                <img src="/img/hos4.jpg" alt="Gallery 5 Dupe" onError={(e)=>{e.target.src="/img/s.jpg"}} />
              </div>
              <div class="fade-right"></div>
            </div>
          </div>
        )}
      </div>

      {/* FOOTER */}
      <footer>
        <p>&copy; 2026 Lumina Health Systems. All rights reserved.</p>
      </footer>
    </>
  );
}