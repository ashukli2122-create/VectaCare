import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { onAuthStateChanged, signOut as firebaseSignOut } from 'firebase/auth';
import { auth } from './firebase';

// Importing all required icons from lucide-react used across your dashboard
import { 
  Heart, 
  MapPin, 
  Bell, 
  User, 
  Home, 
  Calendar, 
  MessageSquare, 
  BriefcaseMedical, 
  Smile, 
  Settings, 
  Phone, 
  LogOut, 
  ChevronLeft, 
  ChevronRight, 
  CheckCircle, 
  PlusCircle, 
  AlertTriangle,
  Clock,       // <--- MAKE SURE THIS IS HERE
  Activity
} from 'lucide-react';

const HomePage = () => {
  const navigate = useNavigate();
  
  // Firebase Auth Dynamic State Integration
  const [currentUser, setCurrentUser] = useState({ name: "Atharv Boga", email: "atharv@gmail.com" });

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setCurrentUser({
          name: firebaseUser.displayName || firebaseUser.email.split('@')[0],
          email: firebaseUser.email,
        });
      } else {
        navigate('/login');
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  // Handle Firebase Account Logouts
  const handleSignOutClick = async () => {
    try {
      await firebaseSignOut(auth);
      navigate('/login');
    } catch (error) {
      console.error("Logout failed: ", error);
    }
  };

  // Sidebar states
  const [isSidebarExpanded, setIsSidebarExpanded] = useState(true);
  const [sidebarWidth, setSidebarWidth] = useState(260);
  const [isResizing, setIsResizing] = useState(false);
  const [activeTab, setActiveTab] = useState('Home');

  // SOS Modal state
  const [isSosOpen, setIsSosOpen] = useState(false);

  // Active user data wrapper reading from our real auth state hook
  const user = {
    name: currentUser.name,
    email: currentUser.email,
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"
  };

  // Handle manual sidebar drag resizing
  const startResizing = (e) => {
    e.preventDefault();
    setIsResizing(true);
  };

  useEffect(() => {
    const handleMouseMove = (e) => {
      if (!isResizing) return;
      let newWidth = e.clientX;
      if (newWidth < 70) newWidth = 70;
      if (newWidth > 400) newWidth = 400;
      setSidebarWidth(newWidth);
      if (newWidth < 160) {
        setIsSidebarExpanded(false);
      } else {
        setIsSidebarExpanded(true);
      }
    };

    const handleMouseUp = () => {
      setIsResizing(false);
    };

    if (isResizing) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }
    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isResizing]);

  // Open Live GPS map link
  const handleGpsClick = () => {
    window.open("https://www.google.com/maps/search/hospitals+near+me/", "_blank");
  };

  const navItems = [
    { name: 'Home', icon: <Home size={22} />, path: '/home' },
    { name: 'Routine', icon: <Calendar size={22} />, path: '/routine' },
    { name: 'Schedule', icon: <Clock size={22} />, path: '/schedule' },
  
  { name: 'Health Bar', icon: <Activity size={22} />, path: '/healthbar' },
    { name: 'MediBot AI', icon: <MessageSquare size={22} />, path: '/chatbot' },
    { name: 'First Aid', icon: <BriefcaseMedical size={22} />, path: '/first-aid' },
    
    { name: 'Settings', icon: <Settings size={22} />, path: '/settings' },
    { name: 'Contact Us', icon: <Phone size={22} />, path: '/contact' },
    
  ];

  // Modified 4 Custom User Routines based on prompt specifications
  const sampleRoutines = [
    { 
      id: 1, 
      title: '💪 Muscle Build & Strength', 
      tag: 'Bulking & Fit',
      tasks: [
        { time: '🌅 7:00 AM', text: 'Drink 500 ml water + eat 2 bananas or soaked dry fruits' },
        { time: '🍳 8:00 AM', text: 'High-protein breakfast (Eggs/Paneer + Oats + Milk)' },
        { time: '🏋️ 5:30 PM', text: 'Strength workout (45–60 min)' },
        { time: '🥤 6:45 PM', text: 'Protein-rich snack (Milk, Peanut Butter, Banana Shake)' },
        { time: '🍽️ 8:00 PM', text: 'Balanced dinner (Rice/Chapati + Protein + Vegetables)' },
        { time: '🌙 10:00 PM', text: 'Warm milk + Sleep 7–9 hours' }
      ]
    },
    { 
      id: 2, 
      title: '🏃 Lean Weight Management', 
      tag: 'Weight Loss',
      tasks: [
        { time: '🌅 6:30 AM', text: 'Drink 500 ml water + 20 min brisk walk' },
        { time: '🍳 8:00 AM', text: 'High-protein breakfast (Eggs/Paneer + Fruits)' },
        { time: '🥗 1:00 PM', text: 'Balanced lunch with vegetables and lean protein' },
        { time: '🏃 5:30 PM', text: '30–45 min workout or cardio' },
        { time: '🍽️ 7:30 PM', text: 'Light dinner, avoid sugary drinks and fried food' },
        { time: '🌙 10:00 PM', text: 'Sleep 7–9 hours' }
      ]
    },
    { 
      id: 3, 
      title: '💧 Ultimate Hydration Track', 
      tag: 'Optimal Water',
      tasks: [
        { time: '🌅 7:00 AM', text: 'Drink 500 ml water after waking' },
        { time: '🕙 10:00 AM', text: 'Drink 300 ml water + eat a fruit' },
        { time: '🍽️ 1:30 PM', text: 'Drink 300 ml water after lunch' },
        { time: '🕔 5:00 PM', text: 'Drink 300 ml water + coconut water (optional)' },
        { time: '🌆 7:30 PM', text: 'Drink 300 ml water with dinner' },
        { time: '🌙 9:30 PM', text: 'Drink 250 ml water before bed' }
      ]
    },
    { 
      id: 4, 
      title: '✨ Glowing Skin & Skincare', 
      tag: 'Dermal Health',
      tasks: [
        { time: '🌅 7:00 AM', text: 'Wash face + drink 500 ml water' },
        { time: '🍊 8:00 AM', text: 'Eat Vitamin C-rich fruits (Orange, Papaya, Amla)' },
        { time: '🧴 9:00 AM', text: 'Apply moisturizer + sunscreen (if going outside)' },
        { time: '🥗 1:00 PM', text: 'Eat vegetables and healthy fats (nuts/seeds)' },
        { time: '🚶 5:30 PM', text: 'Exercise or walk for 30 minutes' },
        { time: '🌙 9:30 PM', text: 'Cleanse face + moisturize + sleep 7–9 hours' }
      ]
    }
  ];

  return (
    <div style={styles.appContainer}>
      {/* 1. TOP HEADER BAR */}
      <header style={styles.topBar}>
        <div style={styles.logoGroup}>
          <div style={styles.logoCircle}>
            <img 
        src="/img/app_logo.png" 
        alt="Vecta Care Logo" 
        style={{ width: '400%', height: '150%', objectFit: 'contain' }} 
      />
          </div>
        
        </div>
        
        <div style={styles.topBarActions}>
          <button style={styles.topBarButton} onClick={handleGpsClick} title="Live GPS Hospitals">
            <MapPin size={20} color="#059669" />
            <span style={styles.actionLabel}>GPS Live Loc</span>
          </button>
          
          <button style={styles.topBarButton} title="Notifications">
            <Bell size={20} color="#64748b" />
          </button>
          
          <button style={styles.topBarButton} onClick={() => navigate('/profile')} title="Profile">
            <User size={20} color="#64748b" />
          </button>
        </div>
      </header>

      <div style={styles.mainLayoutContainer}>
        {/* 2. RESIZABLE SIDEBAR */}
        <aside style={{ ...styles.sidebar, width: isSidebarExpanded ? sidebarWidth : 70 }}>
          <div style={styles.sidebarMenuSection}>
            {navItems.map((item) => {
              const isActive = activeTab === item.name;
              return (
                <button
                  key={item.name}
                  onClick={() => {
                    setActiveTab(item.name);
                    navigate(item.path);
                  }}
                  style={{
                    ...styles.sidebarButton,
                    backgroundColor: isActive ? '#e6f4ea' : 'transparent',
                    color: isActive ? '#059669' : '#475569',
                    justifyContent: isSidebarExpanded ? 'flex-start' : 'center',
                  }}
                  title={item.name}
                >
                  <div style={{ ...styles.iconWrapper, color: isActive ? '#059669' : '#64748b' }}>
                    {item.icon}
                  </div>
                  {isSidebarExpanded && <span style={styles.sidebarItemLabel}>{item.name}</span>}
                  {isActive && isSidebarExpanded && <div style={styles.activeIndicatorPoint} />}
                </button>
              );
            })}
          </div>

          <div style={{ ...styles.profileWidgetCapsule, justifyContent: isSidebarExpanded ? 'flex-start' : 'center' }}>
            <img src={user.avatar} alt="Profile" style={styles.profileWidgetAvatar} />
            {isSidebarExpanded && (
              <div style={styles.profileWidgetMeta}>
                <div style={styles.profileWidgetName}>{user.name}</div>
                <div style={styles.profileWidgetEmail}>{user.email}</div>
              </div>
            )}
            {isSidebarExpanded && (
              <button onClick={handleSignOutClick} style={styles.miniLogoutButton} title="Sign Out">
                <LogOut size={16} color="#ef4444" />
              </button>
            )}
          </div>

          <button 
            style={styles.sidebarCollapseToggle} 
            onClick={() => setIsSidebarExpanded(!isSidebarExpanded)}
          >
            {isSidebarExpanded ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
          </button>

          <div style={styles.resizeHandleStrip} onMouseDown={startResizing} />
        </aside>

        {/* 3. CORE HEALTH DASHBOARD SCROLLABLE PANEL AREA */}
        <main style={styles.contentDashboardArea}>
          <div style={styles.dashboardWelcomeRow}>
            <div>
              <h1 style={styles.dashboardGreetingsTitle}>Good Evening, {user.name.split(' ')[0]} 👋</h1>
              <p style={styles.dashboardSubtitle}>Here is your health summary status checklist for today.</p>
            </div>
            <div style={styles.dateStampBadge}>June 27, 2026</div>
          </div>

          {/* Health Metrics Grid Matrix */}
          <div style={styles.metricsGrid}>
            <div style={styles.metricCard}>
              <div style={{ ...styles.metricIconBox, backgroundColor: '#e0f2fe' }}>💧</div>
              <div style={styles.metricDataValue}>2.4 Liters</div>
              <div style={styles.metricDataLabel}>Water Hydration Intake</div>
            </div>
            <div style={styles.metricCard}>
              <div style={{ ...styles.metricIconBox, backgroundColor: '#fef3c7' }}>⚡</div>
              <div style={styles.metricDataValue}>6,420 Steps</div>
              <div style={styles.metricDataLabel}>Walking Activity counter</div>
            </div>
            <div style={styles.metricCard}>
              <div style={{ ...styles.metricIconBox, backgroundColor: '#dcfce7' }}>❤️</div>
              <div style={styles.metricDataValue}>72 BPM</div>
              <div style={styles.metricDataLabel}>Resting Heart Vital Rate</div>
            </div>
            <div style={styles.metricCard}>
              <div style={{ ...styles.metricIconBox, backgroundColor: '#f3e8ff' }}>💊</div>
              <div style={styles.metricDataValue}>2 Pending</div>
              <div style={styles.metricDataLabel}>Medicine Prescription Reminders</div>
            </div>
          </div>

          {/* ATTRACTIVE FIGMA 2x2 GRID MASTER ROUTINE VIEWPORT PANEL */}
          <h2 style={styles.sectionHeadingTitle}>Recommended Healthcare Routines</h2>
          <div style={styles.routineMasterPanelCard}>
            
            {/* 2x2 Structured Rectangular Block Layout */}
            {/* 2x2 Structured Rectangular Block Layout */}
            <div style={styles.sampleRoutinesGridMatrix}>
              {sampleRoutines.map((routine) => (
                <div key={routine.id} style={styles.rectangularRoutineItem}>
                  <div style={styles.routineItemTopLine}>
                    <h3 style={styles.routineItemTitleText}>{routine.title}</h3>
                    <span style={styles.routineItemTimeBadge}>{routine.tag}</span>
                  </div>
                  
                  {/* Highly readable vertical layout checklist */}
                  <div style={styles.routinePointsList}>
                    {routine.tasks.map((task, index) => (
                      <div key={index} style={styles.routinePointItem}>
                        <span style={styles.taskTimeIndicator}>{task.time}</span>
                        <span style={styles.taskTextContent}>{task.text}</span>
                      </div>
                    ))}
                  </div>

                  {/* Apply Now custom small pill button attached to individual block */}
        <div style={styles.applyBtnContainer}>
          <button 
            style={styles.blockApplyNowBtn} 
            onClick={() => {
              const currentUser = auth.currentUser;
              navigate('/routine', { 
                state: { 
                  selectedRoutine: routine,
                  currentUid: currentUser ? currentUser.uid : null 
                } 
              });
            }}
          >
            <CheckCircle size={14} />
            <span>Apply Now</span>
          </button>
        </div>
                </div>
              ))}
            </div>
            
            {/* Attractive Customizer Trigger Callout Pill Button - Perfectly centered underneath template */}
            <div style={styles.actionButtonWrapperCentering}>
              <button style={styles.customizerActionBtn}onClick={() => navigate('/create-routine')}>
                <PlusCircle size={20} />
                <span>Create your customize routine</span>
              </button>
            </div>
          </div>
        </main>
      </div>

      {/* 4. PREMIUM FLOATING SOS ONE-TAP BUTTON WIDGET */}
      <button 
        style={styles.floatingSosPulseBtn} 
        onClick={() => setIsSosOpen(true)}
        title="Emergency SOS Hub Trigger"
      >
        <span style={styles.sosTextLabel}>SOS</span>
        <div style={styles.sosPulseRingEffect} />
      </button>

      {/* EMERGENCY OVERLAY MODAL */}
      {isSosOpen && (
        <div style={styles.frostedGlassOverlayModal} onClick={() => setIsSosOpen(false)}>
          <div style={styles.emergencyModalCard} onClick={(e) => e.stopPropagation()}>
            <div style={styles.sosModalHeader}>
              <AlertTriangle size={36} color="#ef4444" />
              <h2 style={styles.sosModalTitle}>Emergency SOS Center</h2>
              <p style={styles.sosModalSubtitle}>Need urgent assistance? Tap an option below to connect instantly.</p>
            </div>

            <div style={styles.sosCallButtonContainer}>
              <a href="tel:108" style={{ ...styles.emergencyContactCallLink, backgroundColor: '#ef4444' }}>
                📞 Call Ambulance (108)
              </a>
              <a href="tel:100" style={{ ...styles.emergencyContactCallLink, backgroundColor: '#1d4ed8' }}>
                🚓 Contact Police Department (100)
              </a>
              <a href="tel:101" style={{ ...styles.emergencyContactCallLink, backgroundColor: '#b45309' }}>
                🚒 Alert Fire Control (101)
              </a>
            </div>

            <button style={styles.closeSosModalBtn} onClick={() => setIsSosOpen(false)}>
              Dismiss / Cancel Connection
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

// Premium Styles Matrix containing modern font configurations and color matching
const styles = {
  appContainer: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    width: '100vw',
    backgroundColor: '#f8fafc',
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    overflow: 'hidden',
  },
  topBar: {
    height: '65px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 24px',
    zIndex: 10,
  },
  logoGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  logoCircle: {
  width: '120px',
  height: '60px',
  // backgroundColor and boxShadow removed to make it transparent
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
},
  appNameHeading: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#0f172a',
    letterSpacing: '-0.5px',
  },
  topBarActions: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  topBarButton: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#f1f5f9',
    border: 'none',
    padding: '8px 14px',
    borderRadius: '20px',
    cursor: 'pointer',
    fontWeight: '600',
    fontSize: '0.87rem',
    color: '#334155',
    transition: 'all 0.2s',
  },
  actionLabel: {
    fontSize: '0.85rem',
  },
  mainLayoutContainer: {
    display: 'flex',
    flex: 1,
    position: 'relative',
    overflow: 'hidden',
  },
  sidebar: {
    backgroundColor: '#ffffff',
    borderRight: '1px solid #e2e8f0',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '16px 10px',
    position: 'relative',
    transition: 'width 0.15s ease-out',
    height: '100%',
    boxSizing: 'border-box',
  },
  sidebarMenuSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  sidebarButton: {
    display: 'flex',
    alignItems: 'center',
    border: 'none',
    padding: '12px',
    borderRadius: '12px',
    cursor: 'pointer',
    fontSize: '1rem',
    fontWeight: '600',
    transition: 'all 0.2s ease',
    position: 'relative',
    width: '100%',
  },
  iconWrapper: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  sidebarItemLabel: {
    marginLeft: '14px',
    whiteSpace: 'nowrap',
  },
  activeIndicatorPoint: {
    position: 'absolute',
    right: '12px',
    width: '6px',
    height: '6px',
    backgroundColor: '#059669',
    borderRadius: '50%',
  },
  profileWidgetCapsule: {
    display: 'flex',
    alignItems: 'center',
    padding: '12px 8px',
    backgroundColor: '#f8fafc',
    borderRadius: '16px',
    marginTop: 'auto',
    gap: '10px',
    border: '1px solid #f1f5f9',
    position: 'relative',
  },
  profileWidgetAvatar: {
    width: '36px',
    height: '36px',
    borderRadius: '50%',
    objectFit: 'cover',
  },
  profileWidgetMeta: {
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  profileWidgetName: {
    fontSize: '0.87rem',
    fontWeight: '700',
    color: '#1e293b',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  profileWidgetEmail: {
    fontSize: '0.75rem',
    color: '#64748b',
    whiteSpace: 'nowrap',
    overflow: 'hidden',
    textOverflow: 'ellipsis',
  },
  miniLogoutButton: {
    marginLeft: 'auto',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px',
  },
  sidebarCollapseToggle: {
    position: 'absolute',
    bottom: '80px',
    right: '-12px',
    width: '24px',
    height: '24px',
    borderRadius: '50%',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    cursor: 'pointer',
    zIndex: 5,
    boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
  },
  resizeHandleStrip: {
    position: 'absolute',
    top: 0,
    right: 0,
    width: '4px',
    height: '100%',
    cursor: 'col-resize',
    backgroundColor: 'transparent',
    transition: 'background-color 0.2s',
  },
  contentDashboardArea: {
    flex: 1,
    padding: '32px',
    overflowY: 'auto',
    boxSizing: 'border-box',
  },
  dashboardWelcomeRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    marginBottom: '28px',
  },
  dashboardGreetingsTitle: {
    fontSize: '2rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0,
  },
  dashboardSubtitle: {
    color: '#64748b',
    margin: '4px 0 0 0',
    fontSize: '1rem',
  },
  dateStampBadge: {
    backgroundColor: '#e2e8f0',
    padding: '6px 14px',
    borderRadius: '20px',
    fontSize: '0.9rem',
    fontWeight: '600',
    color: '#475569',
  },
  metricsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
    marginBottom: '36px',
  },
  metricCard: {
    backgroundColor: '#ffffff',
    padding: '20px',
    borderRadius: '20px',
    boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)',
    border: '1px solid #e2e8f0',
  },
  metricIconBox: {
    width: '40px',
    height: '40px',
    borderRadius: '12px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontSize: '1.2rem',
    marginBottom: '14px',
  },
  metricDataValue: {
    fontSize: '1.6rem',
    fontWeight: '700',
    color: '#0f172a',
  },
  metricDataLabel: {
    fontSize: '0.9rem',
    color: '#64748b',
    marginTop: '4px',
  },
  sectionHeadingTitle: {
    fontSize: '1.4rem',
    fontWeight: '700',
    color: '#1e293b',
    marginBottom: '18px',
  },
  routineMasterPanelCard: {
    backgroundColor: '#ffffff',
    padding: '28px',
    borderRadius: '24px',
    border: '2px solid #def7ec',
    boxShadow: '0 10px 30px rgba(5, 150, 105, 0.03)',
    display: 'flex',
    flexDirection: 'column',
    gap: '28px'
  },
  sampleRoutinesGridMatrix: {
    display: 'grid',
    gridTemplateColumns: 'repeat(2, 1fr)',
    gap: '24px',
  },
  rectangularRoutineItem: {
    backgroundColor: '#f8fafc',
    borderRadius: '18px',
    border: '1px solid #e2e8f0',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    gap: '16px',
    boxShadow: '0 2px 4px rgba(0,0,0,0.01)',
  },
  routineItemTopLine: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #e2e8f0',
    paddingBottom: '12px'
  },
  routineItemTitleText: {
    fontSize: '1.2rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  routineItemTimeBadge: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#059669',
    backgroundColor: '#e6f4ea',
    padding: '4px 12px',
    borderRadius: '20px'
  },
  routinePointsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    flex: 1
  },
  routinePointItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px'
  },
  taskTimeIndicator: {
    fontSize: '0.92rem',
    fontWeight: '700',
    color: '#059669'
  },
  taskTextContent: {
    fontSize: '0.98rem',
    color: '#334155',
    lineHeight: '1.4',
    fontWeight: '500'
  },
  applyBtnContainer: {
    display: 'flex',
    justifyContent: 'flex-end',
    marginTop: '8px'
  },
  blockApplyNowBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#e6f4ea',
    color: '#059669',
    border: '1px solid #a7f3d0',
    borderRadius: '20px',
    padding: '8px 16px',
    fontSize: '0.87rem',
    fontWeight: '700',
    cursor: 'pointer',
    transition: 'all 0.2s ease',
  },
  actionButtonWrapperCentering: {
    display: 'flex',
    justifyContent: 'center',
    width: '100%',
    marginTop: '10px'
  },
  customizerActionBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    backgroundColor: '#059669',
    color: '#ffffff',
    border: 'none',
    borderRadius: '24px',
    padding: '14px 36px',
    fontSize: '1.05rem',
    fontWeight: '700',
    cursor: 'pointer',
    boxShadow: '0 4px 14px rgba(5, 150, 105, 0.2)',
    transition: 'all 0.2s ease',
  },
  floatingSosPulseBtn: {
    position: 'fixed',
    bottom: '30px',
    right: '30px',
    width: '65px',
    height: '65px',
    backgroundColor: '#ef4444',
    borderRadius: '50%',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 999,
    boxShadow: '0 8px 24px rgba(239, 68, 68, 0.4)',
  },
  sosTextLabel: {
    color: '#ffffff',
    fontWeight: '800',
    fontSize: '1.1rem',
    letterSpacing: '0.5px',
    zIndex: 2,
  },
  sosPulseRingEffect: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    border: '2px solid #ef4444',
    animation: 'pulse 1.8s infinite ease-out',
    opacity: 0.6,
  },
  frostedGlassOverlayModal: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(15, 23, 42, 0.3)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  emergencyModalCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.85)',
    backdropFilter: 'blur(16px)',
    padding: '36px',
    borderRadius: '24px',
    width: '90%',
    maxWidth: '480px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
    border: '1px solid rgba(255, 255, 255, 0.4)',
    textAlign: 'center',
  },
  sosModalHeader: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
    marginBottom: '24px',
  },
  sosModalTitle: {
    fontSize: '1.6rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0,
  },
  sosModalSubtitle: {
    fontSize: '0.95rem',
    color: '#475569',
    margin: 0,
  },
  sosCallButtonContainer: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    marginBottom: '20px',
  },
  emergencyContactCallLink: {
    display: 'block',
    padding: '16px',
    borderRadius: '14px',
    color: '#ffffff',
    textDecoration: 'none',
    fontWeight: '700',
    fontSize: '1.05rem',
    boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
    transition: 'transform 0.1s',
  },
  closeSosModalBtn: {
    background: 'none',
    border: 'none',
    color: '#64748b',
    fontSize: '0.9rem',
    fontWeight: '600',
    cursor: 'pointer',
    textDecoration: 'underline',
  },
};

// Injection of keyframe pulse logic into document head dynamically
if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.type = "text/css";
  styleSheet.innerText = `
    @keyframes pulse {
      0% { transform: scale(0.95); opacity: 0.8; }
      70% { transform: scale(1.4); opacity: 0; }
      100% { transform: scale(0.95); opacity: 0; }
    }
  `;
  document.head.appendChild(styleSheet);
}

export default HomePage;