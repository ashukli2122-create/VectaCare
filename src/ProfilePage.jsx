import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Camera, FolderOpen, Video, X, ArrowLeft, Edit2, Check, AlertCircle } from 'lucide-react';

const ProfilePage = () => {
  const navigate = useNavigate();
  const fileInputRef = useRef(null);
  const videoRef = useRef(null);

  // Initialize with values parsed from local memory
  const [userData, setUserData] = useState(() => {
    const saved = localStorage.getItem('userProfile');
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      fullName: parsed.fullName || '',
      age: parsed.age || '',
      weight: parsed.weight || '',
      emailId: parsed.emailId || '',
      phoneNumber: parsed.phoneNumber || '',
      bloodGroup: parsed.bloodGroup || '',
      height: parsed.height || '',
      gender: parsed.gender || '',
      emergencyContact: parsed.emergencyContact || '',
      allergies: parsed.allergies || '',
      medicalConditions: parsed.medicalConditions || '',
      medications: parsed.medications || ''
    };
  });
  
  const [avatarImage, setAvatarImage] = useState(() => {
    return localStorage.getItem('userAvatar') || null;
  });
  const [showMenu, setShowMenu] = useState(false);
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [stream, setStream] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const [saveStatus, setSaveStatus] = useState('');

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUserData((prev) => ({ ...prev, [name]: value }));
  };

  const handleDirectoryClick = () => {
    setShowMenu(false);
    fileInputRef.current.click();
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setAvatarImage(imageUrl);
      localStorage.setItem('userAvatar', imageUrl);
    }
  };

  const handleCameraClick = async () => {
    setShowMenu(false);
    setIsCameraActive(true);
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({ video: { width: 300, height: 300 } });
      setStream(mediaStream);
      if (videoRef.current) {
        videoRef.current.srcObject = mediaStream;
      }
    } catch (err) {
      alert("Could not access camera. Please make sure permissions are granted!");
      setIsCameraActive(false);
    }
  };

  const capturePhoto = () => {
    const video = videoRef.current;
    const canvas = document.createElement('canvas');
    canvas.width = video.videoWidth;
    canvas.height = video.videoHeight;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    
    const imageUrl = canvas.toDataURL('image/png');
    setAvatarImage(imageUrl);
    localStorage.setItem('userAvatar', imageUrl);
    stopCamera();
  };

  const stopCamera = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
    }
    setStream(null);
    setIsCameraActive(false);
  };

  const handleSaveProfile = () => {
    setSaveStatus('saving');
    
    // Save to localStorage
    localStorage.setItem('userProfile', JSON.stringify(userData));
    
    // Also sync with global settings if needed
    const settings = JSON.parse(localStorage.getItem('appSettings') || '{}');
    localStorage.setItem('appSettings', JSON.stringify({
      ...settings,
      userProfile: userData
    }));
    
    setTimeout(() => {
      setSaveStatus('saved');
      setIsEditing(false);
      setTimeout(() => setSaveStatus(''), 3000);
    }, 1000);
  };

  const handleEditToggle = () => {
    if (isEditing) {
      // If currently editing, save changes
      handleSaveProfile();
    } else {
      // Enter edit mode
      setIsEditing(true);
    }
  };

  const handleCancelEdit = () => {
    // Reload data from localStorage
    const saved = localStorage.getItem('userProfile');
    const parsed = saved ? JSON.parse(saved) : {};
    setUserData({
      fullName: parsed.fullName || '',
      age: parsed.age || '',
      weight: parsed.weight || '',
      emailId: parsed.emailId || '',
      phoneNumber: parsed.phoneNumber || '',
      bloodGroup: parsed.bloodGroup || '',
      height: parsed.height || '',
      gender: parsed.gender || '',
      emergencyContact: parsed.emergencyContact || '',
      allergies: parsed.allergies || '',
      medicalConditions: parsed.medicalConditions || '',
      medications: parsed.medications || ''
    });
    setIsEditing(false);
  };

  useEffect(() => {
    return () => {
      if (stream) stream.getTracks().forEach(track => track.stop());
    };
  }, [stream]);

  return (
    <div style={styles.backgroundPage}>
      <style>
        {`
          .no-scrollbar::-webkit-scrollbar { width: 0px; background: transparent; }
          .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          input:disabled, select:disabled { opacity: 0.6; cursor: not-allowed; }
        `}
      </style>

      <div style={styles.profileCard}>
        <button onClick={() => navigate('/home')} style={styles.backBtn} title="Back to Dashboard">
          <ArrowLeft size={20} color="#059669" />
        </button>

        <div style={styles.avatarContainer}>
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileChange} 
            accept="image/*" 
            style={{ display: 'none' }} 
          />
          
          <div style={styles.avatarCircle} onClick={() => setShowMenu(!showMenu)} title="Change profile picture">
            <div style={styles.innerAvatarBg}>
              {avatarImage ? (
                <img src={avatarImage} alt="User Avatar" style={styles.avatarImage} />
              ) : (
                <User size={64} color="#059669" />
              )}
              <div style={styles.cameraOverlay}>
                <Camera size={16} color="#ffffff" />
              </div>
            </div>
          </div>

          {showMenu && (
            <div style={styles.dropdownMenu}>
              <button style={styles.menuItem} onClick={handleDirectoryClick}>
                <FolderOpen size={16} style={{ marginRight: '8px' }} /> Choose from Directory
              </button>
              <button style={styles.menuItem} onClick={handleCameraClick}>
                <Video size={16} style={{ marginRight: '8px' }} /> Open Camera
              </button>
            </div>
          )}

          <div style={styles.titleContainer}>
            <h2 style={styles.title}>{userData.fullName || 'Medicare Patient Profile'}</h2>
            <button 
              onClick={handleEditToggle}
              style={styles.editToggleBtn}
              title={isEditing ? "Save Changes" : "Edit Profile"}
            >
              {isEditing ? <Check size={18} color="#059669" /> : <Edit2 size={18} color="#059669" />}
            </button>
          </div>
          <p style={styles.subtitle}>
            {isEditing ? '✏️ Editing mode - modify your health details' : 'Click edit to update your health information'}
          </p>
        </div>

        {isCameraActive && (
          <div style={styles.cameraScreenOverlay}>
            <div style={styles.cameraBox}>
              <button style={styles.closeCamBtn} onClick={stopCamera}><X size={20} /></button>
              <video ref={videoRef} autoPlay playsInline style={styles.videoStream}></video>
              <button style={styles.captureBtn} onClick={capturePhoto}>SNAP PHOTO</button>
            </div>
          </div>
        )}

        <div style={styles.scrollableContainer} className="no-scrollbar">
          <div style={styles.infoGrid}>
            {/* Personal Information */}
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>Personal Information</span>
            </div>
            
            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Full Name</label>
              <input 
                type="text" 
                name="fullName" 
                placeholder="e.g. User Mname Lname" 
                value={userData.fullName} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Age</label>
              <input 
                type="number" 
                name="age" 
                placeholder="e.g. 24" 
                value={userData.age} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Gender</label>
              <select 
                name="gender" 
                value={userData.gender} 
                onChange={handleChange}
                style={styles.input}
                disabled={!isEditing}
              >
                <option value="">Select Gender</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer-not">Prefer not to say</option>
              </select>
            </div>

            {/* Health Metrics */}
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>Health Metrics</span>
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Weight (kg)</label>
              <input 
                type="number" 
                name="weight" 
                placeholder="e.g. 54" 
                value={userData.weight} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroup}>
              <label style={styles.label}>Height (cm)</label>
              <input 
                type="number" 
                name="height" 
                placeholder="e.g. 165" 
                value={userData.height} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Blood Group</label>
              <select 
                name="bloodGroup" 
                value={userData.bloodGroup} 
                onChange={handleChange}
                style={styles.input}
                disabled={!isEditing}
              >
                <option value="">Select Blood Group</option>
                <option value="A+">A+</option>
                <option value="A-">A-</option>
                <option value="B+">B+</option>
                <option value="B-">B-</option>
                <option value="AB+">AB+</option>
                <option value="AB-">AB-</option>
                <option value="O+">O+</option>
                <option value="O-">O-</option>
              </select>
            </div>

            {/* Contact Information */}
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>Contact Information</span>
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Email ID</label>
              <input 
                type="email" 
                name="emailId" 
                placeholder="e.g. user@example.com" 
                value={userData.emailId} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Phone Number</label>
              <input 
                type="tel" 
                name="phoneNumber" 
                placeholder="e.g. +91 98xxx xx210" 
                value={userData.phoneNumber} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Emergency Contact</label>
              <input 
                type="tel" 
                name="emergencyContact" 
                placeholder="e.g. +91 98xxx xx210" 
                value={userData.emergencyContact} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            {/* Medical Information */}
            <div style={styles.sectionHeader}>
              <span style={styles.sectionTitle}>Medical Information</span>
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Allergies</label>
              <input 
                type="text" 
                name="allergies" 
                placeholder="e.g. Penicillin, Peanuts" 
                value={userData.allergies} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Medical Conditions</label>
              <input 
                type="text" 
                name="medicalConditions" 
                placeholder="e.g. Diabetes, Hypertension" 
                value={userData.medicalConditions} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>

            <div style={styles.inputGroupFull}>
              <label style={styles.label}>Current Medications</label>
              <input 
                type="text" 
                name="medications" 
                placeholder="e.g. Metformin 500mg" 
                value={userData.medications} 
                onChange={handleChange} 
                style={styles.input}
                disabled={!isEditing}
              />
            </div>
          </div>
        </div>

        <div style={styles.buttonGroup}>
          {isEditing && (
            <button style={styles.cancelButton} onClick={handleCancelEdit}>
              Cancel
            </button>
          )}
          <button 
            style={{
              ...styles.editButton,
              opacity: saveStatus === 'saving' ? 0.7 : 1,
              cursor: saveStatus === 'saving' ? 'not-allowed' : 'pointer'
            }}
            onClick={handleSaveProfile}
            disabled={saveStatus === 'saving' || !isEditing}
          >
            {saveStatus === 'saving' ? 'Saving...' : 
             saveStatus === 'saved' ? '✓ Saved!' : 
             isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>
      </div>
    </div>
  );
};

const styles = {
  backgroundPage: { 
    height: '100vh', 
    width: '100vw', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    backgroundColor: '#f0fdf4', 
    margin: 0, 
    padding: 0 
  },
  profileCard: { 
    width: '90%', 
    maxWidth: '600px', 
    maxHeight: '90vh', 
    backgroundColor: '#ffffff', 
    padding: '28px', 
    borderRadius: '24px', 
    border: '2px solid #059669', 
    boxShadow: '0 20px 40px rgba(5, 150, 105, 0.08)', 
    display: 'flex', 
    flexDirection: 'column', 
    position: 'relative' 
  },
  backBtn: { 
    position: 'absolute', 
    top: '24px', 
    left: '24px', 
    background: 'none', 
    border: 'none', 
    cursor: 'pointer', 
    padding: '4px', 
    borderRadius: '50%',
    zIndex: 5
  },
  avatarContainer: { 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    marginBottom: '16px', 
    flexShrink: 0, 
    position: 'relative' 
  },
  avatarCircle: { 
    width: '116px', 
    height: '116px', 
    borderRadius: '50%', 
    background: 'linear-gradient(135deg, #059669 0%, #a7f3d0 100%)', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    marginBottom: '12px', 
    cursor: 'pointer', 
    position: 'relative' 
  },
  innerAvatarBg: { 
    width: '106px', 
    height: '106px', 
    borderRadius: '50%', 
    backgroundColor: '#ffffff', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    overflow: 'hidden', 
    position: 'relative' 
  },
  avatarImage: { 
    width: '100%', 
    height: '100%', 
    objectFit: 'cover' 
  },
  cameraOverlay: { 
    position: 'absolute', 
    bottom: 0, 
    width: '100%', 
    backgroundColor: 'rgba(5, 150, 105, 0.7)', 
    padding: '2px 0', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center' 
  },
  dropdownMenu: { 
    position: 'absolute', 
    top: '125px', 
    backgroundColor: '#ffffff', 
    border: '1.5px solid #059669', 
    borderRadius: '12px', 
    boxShadow: '0 10px 25px rgba(0,0,0,0.1)', 
    zIndex: 10, 
    display: 'flex', 
    flexDirection: 'column', 
    padding: '6px', 
    width: '210px' 
  },
  menuItem: { 
    padding: '10px 14px', 
    backgroundColor: 'transparent', 
    border: 'none', 
    textAlign: 'left', 
    fontSize: '0.9rem', 
    color: '#374151', 
    cursor: 'pointer', 
    display: 'flex', 
    alignItems: 'center', 
    borderRadius: '8px', 
    fontFamily: 'system-ui, sans-serif', 
    fontWeight: '500' 
  },
  cameraScreenOverlay: { 
    position: 'absolute', 
    top: 0, 
    left: 0, 
    right: 0, 
    bottom: 0, 
    backgroundColor: 'rgba(0,0,0,0.5)', 
    borderRadius: '22px', 
    display: 'flex', 
    justifyContent: 'center', 
    alignItems: 'center', 
    zIndex: 20 
  },
  cameraBox: { 
    backgroundColor: '#ffffff', 
    padding: '20px', 
    borderRadius: '16px', 
    display: 'flex', 
    flexDirection: 'column', 
    alignItems: 'center', 
    gap: '14px', 
    position: 'relative', 
    border: '2px solid #059669' 
  },
  videoStream: { 
    width: '260px', 
    height: '260px', 
    objectFit: 'cover', 
    borderRadius: '50%', 
    border: '4px solid #059669' 
  },
  captureBtn: { 
    padding: '10px 24px', 
    backgroundColor: '#059669', 
    color: '#ffffff', 
    border: 'none', 
    borderRadius: '8px', 
    fontSize: '0.9rem', 
    fontWeight: '700', 
    cursor: 'pointer' 
  },
  closeCamBtn: { 
    position: 'absolute', 
    top: '10px', 
    right: '10px', 
    backgroundColor: 'transparent', 
    border: 'none', 
    color: '#6b7280', 
    cursor: 'pointer' 
  },
  titleContainer: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    marginTop: '4px'
  },
  title: { 
    fontSize: '1.6rem', 
    color: '#111827', 
    margin: 0, 
    fontFamily: 'system-ui, sans-serif', 
    fontWeight: '700', 
    textAlign: 'center' 
  },
  editToggleBtn: {
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    padding: '4px 8px',
    borderRadius: '8px',
    transition: 'background-color 0.2s',
    ':hover': {
      backgroundColor: '#f0fdf4'
    }
  },
  subtitle: { 
    fontSize: '0.85rem', 
    color: '#6b7280', 
    margin: '4px 0 0 0', 
    fontFamily: 'system-ui, sans-serif', 
    textAlign: 'center', 
    letterSpacing: '0.5px' 
  },
  scrollableContainer: { 
    flex: 1, 
    overflowY: 'auto', 
    overflowX: 'hidden', 
    paddingRight: '2px', 
    marginBottom: '16px', 
    maxHeight: '420px' 
  },
  infoGrid: { 
    display: 'grid', 
    gridTemplateColumns: '1fr 1fr', 
    gap: '12px' 
  },
  sectionHeader: {
    gridColumn: 'span 2',
    marginTop: '8px',
    paddingBottom: '6px',
    borderBottom: '2px solid #e5e7eb'
  },
  sectionTitle: {
    fontSize: '0.9rem',
    fontWeight: '700',
    color: '#059669',
    textTransform: 'uppercase',
    letterSpacing: '0.5px'
  },
  inputGroupFull: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '4px', 
    gridColumn: 'span 2' 
  },
  inputGroup: { 
    display: 'flex', 
    flexDirection: 'column', 
    gap: '4px' 
  },
  label: { 
    fontSize: '0.8rem', 
    fontWeight: '600', 
    color: '#4b5563', 
    fontFamily: 'system-ui, sans-serif' 
  },
  input: { 
    padding: '10px 12px', 
    borderRadius: '10px', 
    border: '1.5px solid #d1d5db', 
    backgroundColor: '#ffffff', 
    fontSize: '0.9rem', 
    outline: 'none', 
    color: '#111827', 
    fontFamily: 'system-ui, sans-serif', 
    fontWeight: '500',
    transition: 'all 0.2s',
    width: '100%',
    boxSizing: 'border-box'
  },
  buttonGroup: { 
    display: 'flex', 
    flexShrink: 0, 
    marginTop: '8px',
    gap: '10px'
  },
  editButton: { 
    flex: 1, 
    padding: '12px', 
    borderRadius: '12px', 
    border: 'none', 
    backgroundColor: '#059669', 
    color: '#ffffff', 
    fontSize: '0.95rem', 
    fontWeight: '700', 
    cursor: 'pointer', 
    fontFamily: 'system-ui, sans-serif',
    transition: 'all 0.2s'
  },
  cancelButton: {
    padding: '12px 24px',
    borderRadius: '12px',
    border: '2px solid #d1d5db',
    backgroundColor: 'transparent',
    color: '#6b7280',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer',
    fontFamily: 'system-ui, sans-serif',
    transition: 'all 0.2s'
  }
};

export default ProfilePage;