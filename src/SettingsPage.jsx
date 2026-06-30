import React, { useState } from 'react';
import { 
  Save, 
  Shield, 
  UserCog, 
  BellRing, 
  Heart, 
  Activity, 
  Clock, 
  Droplet,
  Moon,
  Sun,
  Utensils,
  Pill,
  Calendar,
  Thermometer,
  Timer,
  Weight,
  Ruler,
  Settings,
  AlertCircle
} from 'lucide-react';

const SettingsPage = () => {
  // State for all settings
  const [settings, setSettings] = useState({
    // Profile & Metrics
    measurementUnit: 'metric',
    weightUnit: 'kg',
    heightUnit: 'cm',
    temperatureUnit: 'celsius',
    
    // Health Monitoring
    emergencyAlertMode: 'auto',
    heartRateMonitoring: true,
    bloodPressureTracking: true,
    glucoseMonitoring: false,
    sleepTracking: true,
    
    // Routine & Schedule
    wakeUpTime: '07:00',
    bedTime: '22:30',
    mealReminders: true,
    medicationReminders: true,
    workoutReminders: false,
    waterIntakeReminder: true,
    
    // Notifications
    pushNotifications: true,
    emailNotifications: false,
    smsAlerts: false,
    dailyDigest: true,
    weeklyReport: true,
    
    // Privacy
    shareWithDoctor: true,
    anonymizedData: false,
    twoFactorAuth: false,
    
    // Display
    darkMode: false,
    fontSize: 'medium',
    language: 'english'
  });

  const [saveStatus, setSaveStatus] = useState('');

  const handleChange = (key, value) => {
    setSettings(prev => ({
      ...prev,
      [key]: value
    }));
  };

  const handleSave = () => {
    setSaveStatus('saving');
    
    // Simulate saving to backend
    setTimeout(() => {
      setSaveStatus('saved');
      setTimeout(() => setSaveStatus(''), 3000);
    }, 1500);
  };

  const handleCheckboxChange = (key) => {
    setSettings(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <h1 style={styles.title}>Health & Routine Settings</h1>
        <p style={styles.subtitle}>Customize your healthcare experience and daily wellness routine.</p>
      </div>

      <div style={styles.formContainer}>
        {/* Profile & Metrics Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <UserCog size={20} style={styles.sectionIcon} /> 
            <span>Profile & Health Metrics</span>
          </div>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Measurement System</label>
              <select 
                style={styles.select}
                value={settings.measurementUnit}
                onChange={(e) => handleChange('measurementUnit', e.target.value)}
              >
                <option value="metric">Metric (kg, cm, °C)</option>
                <option value="imperial">Imperial (lbs, inches, °F)</option>
              </select>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Weight Unit</label>
              <select 
                style={styles.select}
                value={settings.weightUnit}
                onChange={(e) => handleChange('weightUnit', e.target.value)}
              >
                <option value="kg">Kilograms (kg)</option>
                <option value="lbs">Pounds (lbs)</option>
              </select>
            </div>
          </div>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Height Unit</label>
              <select 
                style={styles.select}
                value={settings.heightUnit}
                onChange={(e) => handleChange('heightUnit', e.target.value)}
              >
                <option value="cm">Centimeters (cm)</option>
                <option value="ft">Feet/Inches (ft/in)</option>
              </select>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Temperature</label>
              <select 
                style={styles.select}
                value={settings.temperatureUnit}
                onChange={(e) => handleChange('temperatureUnit', e.target.value)}
              >
                <option value="celsius">Celsius (°C)</option>
                <option value="fahrenheit">Fahrenheit (°F)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Health Monitoring Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Heart size={20} style={styles.sectionIcon} /> 
            <span>Health Monitoring</span>
          </div>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Emergency Alert Mode</label>
              <select 
                style={styles.select}
                value={settings.emergencyAlertMode}
                onChange={(e) => handleChange('emergencyAlertMode', e.target.value)}
              >
                <option value="auto">Auto-Dial Emergency Services</option>
                <option value="manual">Manual Prompts Only</option>
                <option value="family">Alert Family Members First</option>
              </select>
            </div>
          </div>
          <div style={styles.checkboxGrid}>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.heartRateMonitoring}
                onChange={() => handleCheckboxChange('heartRateMonitoring')}
              />
              <Heart size={14} style={styles.inlineIcon} /> Heart Rate Monitoring
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.bloodPressureTracking}
                onChange={() => handleCheckboxChange('bloodPressureTracking')}
              />
              <Activity size={14} style={styles.inlineIcon} /> Blood Pressure Tracking
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.glucoseMonitoring}
                onChange={() => handleCheckboxChange('glucoseMonitoring')}
              />
              <Droplet size={14} style={styles.inlineIcon} /> Glucose Monitoring
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.sleepTracking}
                onChange={() => handleCheckboxChange('sleepTracking')}
              />
              <Moon size={14} style={styles.inlineIcon} /> Sleep Tracking
            </label>
          </div>
        </div>

        {/* Daily Routine Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Clock size={20} style={styles.sectionIcon} /> 
            <span>Daily Wellness Routine</span>
          </div>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Sun size={14} style={styles.inlineIcon} /> Wake Up Time
              </label>
              <input 
                type="time" 
                style={styles.timeInput}
                value={settings.wakeUpTime}
                onChange={(e) => handleChange('wakeUpTime', e.target.value)}
              />
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>
                <Moon size={14} style={styles.inlineIcon} /> Bed Time
              </label>
              <input 
                type="time" 
                style={styles.timeInput}
                value={settings.bedTime}
                onChange={(e) => handleChange('bedTime', e.target.value)}
              />
            </div>
          </div>
          <div style={styles.checkboxGrid}>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.mealReminders}
                onChange={() => handleCheckboxChange('mealReminders')}
              />
              <Utensils size={14} style={styles.inlineIcon} /> Meal Reminders
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.medicationReminders}
                onChange={() => handleCheckboxChange('medicationReminders')}
              />
              <Pill size={14} style={styles.inlineIcon} /> Medication Reminders
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.workoutReminders}
                onChange={() => handleCheckboxChange('workoutReminders')}
              />
              <Activity size={14} style={styles.inlineIcon} /> Workout Reminders
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.waterIntakeReminder}
                onChange={() => handleCheckboxChange('waterIntakeReminder')}
              />
              <Droplet size={14} style={styles.inlineIcon} /> Water Intake Reminder
            </label>
          </div>
        </div>

        {/* Notifications Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <BellRing size={20} style={styles.sectionIcon} /> 
            <span>Notification Preferences</span>
          </div>
          <div style={styles.checkboxGrid}>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.pushNotifications}
                onChange={() => handleCheckboxChange('pushNotifications')}
              />
              Push Notifications
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.emailNotifications}
                onChange={() => handleCheckboxChange('emailNotifications')}
              />
              Email Notifications
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.smsAlerts}
                onChange={() => handleCheckboxChange('smsAlerts')}
              />
              SMS Alerts
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.dailyDigest}
                onChange={() => handleCheckboxChange('dailyDigest')}
              />
              <Calendar size={14} style={styles.inlineIcon} /> Daily Health Digest
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.weeklyReport}
                onChange={() => handleCheckboxChange('weeklyReport')}
              />
              <Calendar size={14} style={styles.inlineIcon} /> Weekly Progress Report
            </label>
          </div>
        </div>

        {/* Privacy & Security Section */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Shield size={20} style={styles.sectionIcon} /> 
            <span>Privacy & Security</span>
          </div>
          <div style={styles.checkboxGrid}>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.shareWithDoctor}
                onChange={() => handleCheckboxChange('shareWithDoctor')}
              />
              Share Health Data with Doctor
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.anonymizedData}
                onChange={() => handleCheckboxChange('anonymizedData')}
              />
              Allow Anonymized Data for Research
            </label>
            <label style={styles.checkboxItem}>
              <input 
                type="checkbox" 
                checked={settings.twoFactorAuth}
                onChange={() => handleCheckboxChange('twoFactorAuth')}
              />
              <Shield size={14} style={styles.inlineIcon} /> Enable Two-Factor Authentication
            </label>
          </div>
        </div>

        {/* Display Preferences */}
        <div style={styles.section}>
          <div style={styles.sectionHeader}>
            <Settings size={20} style={styles.sectionIcon} /> 
            <span>Display Preferences</span>
          </div>
          <div style={styles.row}>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Language</label>
              <select 
                style={styles.select}
                value={settings.language}
                onChange={(e) => handleChange('language', e.target.value)}
              >
                <option value="english">English</option>
                <option value="spanish">Spanish</option>
                <option value="french">French</option>
                <option value="german">German</option>
                <option value="hindi">Hindi</option>
                <option value="chinese">Chinese</option>
                <option value="arabic">Arabic</option>
              </select>
            </div>
            <div style={styles.inputGroup}>
              <label style={styles.label}>Font Size</label>
              <select 
                style={styles.select}
                value={settings.fontSize}
                onChange={(e) => handleChange('fontSize', e.target.value)}
              >
                <option value="small">Small</option>
                <option value="medium">Medium</option>
                <option value="large">Large</option>
                <option value="xlarge">Extra Large</option>
              </select>
            </div>
          </div>
          <div style={styles.checkboxLine}>
            <input 
              type="checkbox" 
              checked={settings.darkMode}
              onChange={() => handleCheckboxChange('darkMode')}
              id="darkMode"
            />
            <label htmlFor="darkMode" style={styles.checkLabel}>
              <Moon size={14} style={styles.inlineIcon} /> Enable Dark Mode
            </label>
          </div>
        </div>

        {/* Save Button */}
        <div style={styles.buttonContainer}>
          <button 
            style={{
              ...styles.saveBtn,
              opacity: saveStatus === 'saving' ? 0.7 : 1,
              cursor: saveStatus === 'saving' ? 'not-allowed' : 'pointer'
            }}
            onClick={handleSave}
            disabled={saveStatus === 'saving'}
          >
            <Save size={18} /> 
            {saveStatus === 'saving' ? 'Saving...' : 'Save All Settings'}
          </button>
          {saveStatus === 'saved' && (
            <span style={styles.savedMessage}>✓ Settings saved successfully!</span>
          )}
        </div>
      </div>
    </div>
  );
};

const styles = {
  container: { 
    padding: '32px', 
    boxSizing: 'border-box', 
    width: '100%',
    fontFamily: 'sans-serif',
    background: '#f5f5f5',
    minHeight: '100vh'
  },
  header: {
    marginBottom: '28px'
  },
  title: { 
    fontSize: '1.6rem', 
    fontWeight: '800', 
    color: '#0f172a', 
    margin: 0 
  },
  subtitle: { 
    color: '#64748b', 
    margin: '4px 0 0 0',
    fontSize: '0.95rem'
  },
  formContainer: { 
    backgroundColor: '#fff', 
    border: '1px solid #e2e8f0', 
    padding: '28px', 
    borderRadius: '20px', 
    maxWidth: '800px',
    boxShadow: '0 1px 3px rgba(0,0,0,0.1)'
  },
  section: {
    marginBottom: '28px',
    paddingBottom: '24px',
    borderBottom: '1px solid #f1f5f9'
  },
  sectionHeader: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '10px', 
    fontWeight: '700', 
    color: '#0f172a', 
    paddingBottom: '12px', 
    marginBottom: '18px',
    fontSize: '1.05rem'
  },
  sectionIcon: {
    color: '#059669'
  },
  row: { 
    display: 'flex', 
    gap: '20px', 
    marginBottom: '16px',
    flexWrap: 'wrap'
  },
  inputGroup: { 
    flex: 1, 
    minWidth: '200px',
    display: 'flex', 
    flexDirection: 'column', 
    gap: '6px' 
  },
  label: { 
    fontSize: '0.85rem', 
    fontWeight: '600', 
    color: '#475569',
    display: 'flex',
    alignItems: 'center',
    gap: '4px'
  },
  select: { 
    padding: '10px', 
    borderRadius: '10px', 
    border: '1px solid #cbd5e1', 
    outline: 'none',
    backgroundColor: '#fff',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s'
  },
  timeInput: {
    padding: '10px',
    borderRadius: '10px',
    border: '1px solid #cbd5e1',
    outline: 'none',
    fontSize: '0.95rem',
    transition: 'border-color 0.2s'
  },
  checkboxGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))',
    gap: '10px',
    marginTop: '8px'
  },
  checkboxItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    fontSize: '0.9rem',
    color: '#334155',
    cursor: 'pointer',
    padding: '6px 10px',
    borderRadius: '8px',
    transition: 'background-color 0.2s'
  },
  checkboxLine: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '10px',
    marginTop: '8px'
  },
  checkLabel: { 
    fontSize: '0.92rem', 
    color: '#334155', 
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    cursor: 'pointer'
  },
  inlineIcon: {
    display: 'inline',
    verticalAlign: 'middle',
    marginRight: '2px'
  },
  buttonContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    marginTop: '8px'
  },
  saveBtn: { 
    display: 'flex', 
    alignItems: 'center', 
    gap: '8px', 
    backgroundColor: '#059669', 
    color: '#fff', 
    border: 'none', 
    padding: '12px 24px', 
    borderRadius: '12px', 
    fontWeight: '600',
    fontSize: '0.95rem',
    transition: 'all 0.2s'
  },
  savedMessage: {
    color: '#059669',
    fontWeight: '500',
    fontSize: '0.95rem'
  }
};

export default SettingsPage;