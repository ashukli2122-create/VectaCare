import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from './firebase'; // Import your backend connector
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile } from 'firebase/auth';

const LoginPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', username: '', email: '', password: '' });
  const [emailError, setEmailError] = useState('');

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (name === 'email') setEmailError(''); 
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setEmailError('');

    const emailValidationRule = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    if (!emailValidationRule.test(formData.email)) {
      setEmailError('Access Denied: Please enter a proper email format.');
      return;
    }

    try {
      // 1. Try logging into Firebase Auth first
      await signInWithEmailAndPassword(auth, formData.email, formData.password);
      
      // Save data locally so the Profile screen can inherit it instantly
      localStorage.setItem('userProfile', JSON.stringify({
        fullName: formData.name,
        emailId: formData.email,
        username: formData.username
      }));

      navigate('/home');
    } catch (loginError) {
      // 2. If user doesn't exist, automatically sign them up
      if (loginError.code === 'auth/user-not-found' || loginError.code === 'auth/invalid-credential') {
        try {
          const userCredential = await createUserWithEmailAndPassword(auth, formData.email, formData.password);
          
          // Attach Name to the Firebase user metadata profile block
          await updateProfile(userCredential.user, {
            displayName: formData.name
          });

          // Save details locally so the profile layout reads them seamlessly
          localStorage.setItem('userProfile', JSON.stringify({
            fullName: formData.name,
            emailId: formData.email,
            username: formData.username
          }));
          
          navigate('/home');
        } catch (signUpError) {
          setEmailError(signUpError.message.replace("Firebase: ", ""));
        }
      } else {
        setEmailError(loginError.message.replace("Firebase: ", ""));
      }
    }
  };

  return (
    <div style={styles.backgroundPage}>
      <div style={styles.loginCard}>
        <h2 style={styles.cardTitle}>Login</h2>
        <form onSubmit={handleSubmit} style={styles.form}>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Name</label>
            <input type="text" name="name" required value={formData.name} onChange={handleInputChange} style={styles.input} placeholder="Your Full Name"/>
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Username</label>
            <input type="text" name="username" required value={formData.username} onChange={handleInputChange} style={styles.input} placeholder="Choose a username"/>
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Email Address</label>
            <input type="text" name="email" required value={formData.email} onChange={handleInputChange} style={{...styles.input, borderColor: emailError ? '#ef4444' : '#10b981'}} placeholder="name@healthcare.com"/>
            {emailError && <span style={styles.errorText}>{emailError}</span>}
          </div>
          <div style={styles.inputGroup}>
            <label style={styles.label}>Password</label>
            <input type="password" name="password" required value={formData.password} onChange={handleInputChange} style={styles.input} placeholder="••••••••"/>
          </div>
          <button type="submit" style={styles.submitButton}>SUBMIT</button>
        </form>
      </div>
    </div>
  );
};

const styles = {
  backgroundPage: { height: '100vh', width: '100vw', display: 'flex', justifyContent: 'center', alignItems: 'center', backgroundColor: '#ffffff' },
  loginCard: { width: '90%', maxWidth: '400px', backgroundColor: '#ffffff', padding: '36px', borderRadius: '16px', border: '2px solid #10b981', boxShadow: '0 10px 25px rgba(16, 185, 129, 0.1)' },
  cardTitle: { textAlign: 'center', fontSize: '2.2rem', color: '#111827', marginBottom: '28px', fontFamily: 'system-ui, sans-serif', fontWeight: '700' },
  form: { display: 'flex', flexDirection: 'column', gap: '20px' },
  inputGroup: { display: 'flex', flexDirection: 'column', gap: '6px' },
  label: { fontSize: '0.85rem', fontWeight: '600', color: '#4b5563', fontFamily: 'system-ui, sans-serif' },
  input: { padding: '12px 14px', borderRadius: '10px', border: '1px solid #10b981', backgroundColor: '#ffffff', fontSize: '1rem', outline: 'none', fontFamily: 'system-ui, sans-serif' },
  errorText: { fontSize: '0.78rem', color: '#ef4444', marginTop: '3px', fontFamily: 'system-ui, sans-serif' },
  submitButton: { marginTop: '12px', padding: '14px', borderRadius: '10px', border: 'none', backgroundColor: '#10b981', color: '#ffffff', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', fontFamily: 'system-ui, sans-serif', letterSpacing: '1px' }
};

export default LoginPage;