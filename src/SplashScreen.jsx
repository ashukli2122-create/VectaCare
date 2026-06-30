import React, { useEffect } from 'react';
import { Heart } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase';


// 1. Declare styles at the very top so the component can safely read them
const styles = {
  container: {
    height: '100vh',
    width: '100vw',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ffffff', // Clean white background
    margin: 0,
    padding: 0,
    overflow: 'hidden'
  },
  logoContainer: {
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px'
  },
  iconCircle: {
    width: '120px',
    height: '120px',
    borderRadius: '50%',
    backgroundColor: '#059669', // Brand green for the icon background
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: '10px',
    boxShadow: '0 10px 25px rgba(5, 150, 105, 0.2)' // Gentle shadow for depth
  },
  title: {
    fontSize: '3rem',
    color: '#059669', // Green text color
    margin: 0,
    fontFamily: 'system-ui, sans-serif',
    fontWeight: '800',
    letterSpacing: '1px'
  },
  subtitle: {
    fontSize: '1.1rem',
    color: '#4b5563', // Dark grey for contrast
    margin: 0,
    fontFamily: 'system-ui, sans-serif',
    fontWeight: '500',
    letterSpacing: '0.5px'
  }
};

const SplashScreen = () => {
  const navigate = useNavigate();

  useEffect(() => {
    // Wait 3 seconds, then go to the VisitPage
    const timer = setTimeout(() => {
      navigate('/visit');
    }, 3000);

    return () => clearTimeout(timer);
  }, [navigate]);
  return (
    <div style={styles.container}>
      <div style={styles.logoContainer}>
        <div style={styles.iconCircle}>
          <Heart size={80} color="#ffffff" fill="#ffffff" />
        </div>
        <h1 style={styles.title}>VectaCare</h1>
        <p style={styles.subtitle}>Your Digital Health Partner</p>
      </div>
    </div>
  );
};

export default SplashScreen;