import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SplashScreen from './SplashScreen';
import VisitPage from './VisitPage';
import LoginPage from './LoginPage';
import HomePage from './HomePage';
import ProfilePage from './ProfilePage';
import ChatbotPage from './ChatbotPage'; 
import FirstAidPage from './FirstAidPage';
import RoutinePage from './RoutinePage';
import CreateRoutinePage from './CreateRoutinePage';
import SchedulePage from './SchedulePage';
import HealthBarPage from './HealthBarPage';
import SettingsPage from './SettingsPage';
import ContactPage from './ContactPage';
// Remove the unused import: import { Contact } from 'lucide-react';

function App() {
  return (
    <Router>
      <Routes>
        {/* Step 1: Default entry point */}
        <Route path="/" element={<SplashScreen />} />
        
        {/* Step 2: Landing page after splash */}
        <Route path="/visit" element={<VisitPage />} />
        
        {/* Step 3: Login page after clicking Get Started */}
        <Route path="/login" element={<LoginPage />} />
        
        {/* Application Functional Dashboards */}
        <Route path="/home" element={<HomePage />} /> 
        <Route path="/profile" element={<ProfilePage />} /> 
        <Route path="/chatbot" element={<ChatbotPage />} /> 
        <Route path="/first-aid" element={<FirstAidPage />} />
        
        {/* Routine Workspaces */}
        <Route path="/routine" element={<RoutinePage />} />
        <Route path="/create-routine" element={<CreateRoutinePage />} />
        <Route path="/schedule" element={<SchedulePage />} />
        <Route path="/healthbar" element={<HealthBarPage />} />
        <Route path="/settings" element={<SettingsPage />} />
        <Route path="/contact" element={<ContactPage />} /> {/* ✅ Contact route already exists */}
      </Routes>
    </Router>
  );
}

export default App;