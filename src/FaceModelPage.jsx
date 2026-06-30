import React, { useState } from 'react';
import { Camera, RefreshCw } from 'lucide-react';

const FaceModelPage = () => {
  const [isScanning, setIsScanning] = useState(false);

  const handleScanTrigger = () => {
    setIsScanning(true);
    setTimeout(() => setIsScanning(false), 3500); // Mimicking a 3.5s diagnosis pass
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>AI Facial Expression Vital Model</h1>
      <p style={styles.subtitle}>Analyze expressions, physical exhaustion levels, or asymmetry indexes.</p>

      <div style={styles.videoBoxViewport}>
        {isScanning && <div style={styles.scanningBarOverlay} />}
        <div style={styles.cameraFrameTarget} />
        <Camera size={48} color={isScanning ? "#059669" : "#94a3b8"} />
        <p style={styles.viewportTip}>{isScanning ? "Processing analysis telemetry matrices..." : "Camera ready to process scan profile"}</p>
      </div>

      <div style={styles.actionContainer}>
        <button style={styles.actionBtn} onClick={handleScanTrigger} disabled={isScanning}>
          <RefreshCw size={18} style={{animation: isScanning ? 'spin 1s infinite linear' : 'none'}} />
          {isScanning ? "Evaluating Facial Map..." : "Initiate Scanning Cycle"}
        </button>
      </div>
    </div>
  );
};

const styles = {
  container: { padding: '32px', display: 'flex', flexDirection: 'column', alignItems: 'center', width: '100%', boxSizing: 'border-box' },
  title: { fontSize: '1.6rem', fontWeight: '800', color: '#0f172a', margin: 0, width: '100%' },
  subtitle: { color: '#64748b', margin: '4px 0 32px 0', width: '100%' },
  videoBoxViewport: { width: '100%', maxWidth: '540px', height: '360px', backgroundColor: '#0f172a', borderRadius: '24px', display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', position: 'relative', overflow: 'hidden', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)' },
  cameraFrameTarget: { position: 'absolute', width: '220px', height: '220px', border: '2px dashed rgba(255,255,255,0.4)', borderRadius: '50%' },
  viewportTip: { color: '#94a3b8', fontSize: '0.9rem', marginTop: '16px', zIndex: 2 },
  actionContainer: { marginTop: '24px' },
  actionBtn: { backgroundColor: '#059669', color: '#fff', border: 'none', padding: '14px 28px', borderRadius: '14px', fontSize: '1rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '10px' },
  scanningBarOverlay: { position: 'absolute', top: 0, left: 0, width: '100%', height: '4px', backgroundColor: '#10b981', boxShadow: '0 0 12px #10b981', animation: 'scanMove 2s infinite ease-in-out' }
};

if (typeof document !== 'undefined') {
  const styleSheet = document.createElement("style");
  styleSheet.innerText = `
    @keyframes scanMove { 0% { top: 0%; } 50% { top: 100%; } 100% { top: 0%; } }
    @keyframes spin { 100% { transform: rotate(360deg); } }
  `;
  document.head.appendChild(styleSheet);
}

export default FaceModelPage;