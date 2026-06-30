import React, { useState, useEffect, useRef } from 'react';
import Chart from 'chart.js/auto';

export default function LuminaDashboard() {
  // 1. Initial State (Mocking your Database)
  const [vitalsHistory, setVitalsHistory] = useState([
    { time_recorded: "08:00", heart_rate: 65, systolic_bp: 115, diastolic_bp: 75, oxygen_level: 99 },
    { time_recorded: "10:30", heart_rate: 72, systolic_bp: 118, diastolic_bp: 79, oxygen_level: 98 },
    { time_recorded: "13:00", heart_rate: 85, systolic_bp: 125, diastolic_bp: 82, oxygen_level: 97 },
    { time_recorded: "16:45", heart_rate: 78, systolic_bp: 120, diastolic_bp: 80, oxygen_level: 98 }
  ]);

  const nutrition = {
    protein_current: 46, protein_target: 65,
    carbs_current: 210, carbs_target: 275,
    magnesium_current: 340, magnesium_target: 400,
    vitamins_current: 5, vitamins_target: 6
  };

  const latestVitals = vitalsHistory[vitalsHistory.length - 1];
  const chartRef = useRef(null);
  const chartInstance = useRef(null);

  // 2. Form Submission Handler
  const handleAddVital = (e) => {
    e.preventDefault();
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    
    const newVital = {
      time_recorded: timeString,
      heart_rate: parseInt(e.target.heart_rate.value),
      systolic_bp: parseInt(e.target.systolic_bp.value),
      diastolic_bp: parseInt(e.target.diastolic_bp.value),
      oxygen_level: parseInt(e.target.oxygen_level.value),
    };

    setVitalsHistory([...vitalsHistory, newVital]);
    e.target.reset();
  };

  // 3. Chart.js Effect Hook
  useEffect(() => {
    if (chartInstance.current) {
      chartInstance.current.destroy();
    }

    const ctx = chartRef.current.getContext('2d');
    
    const hrGradient = ctx.createLinearGradient(0, 0, 0, 400);
    hrGradient.addColorStop(0, 'rgba(239, 68, 68, 0.2)');
    hrGradient.addColorStop(1, 'rgba(239, 68, 68, 0.0)');
    
    const bpGradient = ctx.createLinearGradient(0, 0, 0, 400);
    bpGradient.addColorStop(0, 'rgba(37, 99, 235, 0.2)');
    bpGradient.addColorStop(1, 'rgba(37, 99, 235, 0.0)');

    chartInstance.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: vitalsHistory.map(v => v.time_recorded),
        datasets: [
          {
            label: 'Heart Rate (BPM)',
            data: vitalsHistory.map(v => v.heart_rate),
            borderColor: '#ef4444',
            backgroundColor: hrGradient,
            borderWidth: 3,
            pointBackgroundColor: '#ef4444',
            pointRadius: 4,
            pointHoverRadius: 6,
            tension: 0.4,
            fill: true
          },
          {
            label: 'Systolic BP (mmHg)',
            data: vitalsHistory.map(v => v.systolic_bp),
            borderColor: '#2563eb',
            backgroundColor: bpGradient,
            borderWidth: 3,
            pointBackgroundColor: '#2563eb',
            pointRadius: 4,
            pointHoverRadius: 6,
            tension: 0.4,
            fill: true
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        interaction: { mode: 'index', intersect: false },
        plugins: {
          legend: { labels: { color: '#14532d', font: { family: "'Inter', sans-serif", size: 13 } } },
          tooltip: {
            backgroundColor: 'rgba(255, 255, 255, 0.95)',
            titleColor: '#16a34a',
            bodyColor: '#14532d',
            borderColor: 'rgba(22, 163, 74, 0.2)',
            borderWidth: 1,
            padding: 12
          }
        },
        scales: {
          y: { grid: { color: 'rgba(22, 163, 74, 0.05)', drawBorder: false }, ticks: { color: '#166534', padding: 10 } },
          x: { grid: { display: false, drawBorder: false }, ticks: { color: '#166534', padding: 10 } }
        }
      }
    });

    return () => { if (chartInstance.current) chartInstance.current.destroy(); };
  }, [vitalsHistory]);

  return (
    <>
      <style>{`
        :root {
            --bg-dark: #ffffff;
            --bg-gradient: linear-gradient(135deg, #ffffff 0%, #f4fbf7 100%);
            --primary-cyan: #16a34a;
            --primary-cyan-hover: #15803d;
            --secondary-blue: #2563eb;
            --success-green: #22c55e;
            --danger-red: #ef4444;
            --text-main: #14532d;
            --text-muted: #166534;
            --text-dark: #ffffff;
            --glass-bg: rgba(255, 255, 255, 0.9);
            --glass-border: rgba(22, 163, 74, 0.25);
            --glass-shadow: 0 8px 32px 0 rgba(22, 163, 74, 0.08);
            --border-radius-sm: 8px;
            --border-radius-md: 15px;
            --border-radius-lg: 25px;
            --transition-speed: 0.3s;
            --font-main: 'Inter', 'Segoe UI', Tahoma, Geneva, sans-serif;
        }
        .dashboard-container { background: var(--bg-gradient); color: var(--text-main); min-height: 100vh; font-family: var(--font-main); }
        .nav { background: rgba(255, 255, 255, 0.9); backdrop-filter: blur(15px); padding: 1.2rem 4%; display: flex; justify-content: space-between; border-bottom: 1px solid var(--glass-border); box-shadow: 0 4px 20px rgba(22, 163, 74, 0.05); }
        .logo { font-size: 1.6rem; font-weight: 700; color: var(--primary-cyan); text-decoration: none; display: flex; gap: 12px; align-items: center; }
        .nav-link { color: var(--text-main); text-decoration: none; font-weight: 500; padding: 0.5rem 1rem; }
        .main-wrapper { padding: 3rem 5%; max-width: 1600px; margin: 0 auto; }
        .glass-card { background: var(--glass-bg); border: 1px solid var(--glass-border); border-radius: var(--border-radius-md); padding: 2.5rem; box-shadow: var(--glass-shadow); margin-bottom: 2.5rem; transition: transform var(--transition-speed) ease; }
        .glass-card:hover { transform: translateY(-5px); box-shadow: 0 12px 40px 0 rgba(22, 163, 74, 0.12); }
        h1 { font-size: 2.8rem; border-bottom: 2px solid rgba(22, 163, 74, 0.15); padding-bottom: 1rem; margin-bottom: 1rem; }
        h3 { font-size: 1.5rem; color: var(--primary-cyan); margin-bottom: 1.5rem; }
        .btn-glow { background: rgba(22, 163, 74, 0.05); color: var(--primary-cyan); border: 2px solid var(--primary-cyan); padding: 1rem 2rem; border-radius: var(--border-radius-lg); cursor: pointer; font-weight: 700; width: 100%; transition: all var(--transition-speed) ease; text-transform: uppercase; margin-top: 1rem;}
        .btn-glow:hover { background: var(--primary-cyan); color: var(--text-dark); }
        .grid-2 { display: grid; grid-template-columns: repeat(auto-fit, minmax(400px, 1fr)); gap: 3rem; margin-bottom: 3rem; }
        .vital-input { width: 100%; padding: 0.8rem 1rem; border: 1px solid rgba(22, 163, 74, 0.2); border-radius: var(--border-radius-sm); outline: none; margin-bottom: 1.5rem; box-sizing: border-box; }
        .form-grid-inner { display: grid; grid-template-columns: 1fr 1fr; gap: 1rem; }
        .progress-circle { width: 130px; height: 130px; border-radius: 50%; display: flex; align-items: center; justify-content: center; font-size: 1.8rem; font-weight: 700; position: relative; background: conic-gradient(var(--bar-color) var(--progress), rgba(22, 163, 74, 0.08) 0deg); }
        .progress-circle::before { content: ""; position: absolute; inset: 12px; background: #ffffff; border-radius: 50%; }
        .progress-circle span { position: relative; z-index: 1; }
        .nutrition-track { width: 100%; background: rgba(22, 163, 74, 0.08); border-radius: 10px; height: 10px; margin: 1rem 0; }
        .nutrition-bar { height: 100%; background: linear-gradient(90deg, #22c55e, var(--primary-cyan)); border-radius: 10px; }
      `}</style>

      <div className="dashboard-container">
        <nav className="nav">
          <div className="logo">VectaCare</div>
          <div><a href="/" className="nav-link">Dashboard</a></div>
        </nav>

        <div className="main-wrapper">
          <div className="dashboard-header">
            <h1>Main Command Dashboard</h1>
            <p style={{ color: "var(--text-muted)", fontSize: "1.1rem", marginBottom: "3rem" }}>
              Welcome to your health intelligence center. Live metrics displayed below.
            </p>
          </div>

          <div className="glass-card">
            <h3>Biometric Timeline (Last 24 Hours)</h3>
            <div style={{ position: "relative", height: "350px", width: "100%" }}>
              <canvas ref={chartRef}></canvas>
            </div>
          </div>

          <div className="grid-2">
            <div className="glass-card">
              <h3>Log New Vitals</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Manual Entry Console</p>
              <form onSubmit={handleAddVital}>
                <div className="form-grid-inner">
                  <div>
                    <label>Heart Rate (BPM)</label>
                    <input type="number" name="heart_rate" className="vital-input" required />
                  </div>
                  <div>
                    <label>Oxygen Level (%)</label>
                    <input type="number" name="oxygen_level" className="vital-input" required />
                  </div>
                </div>
                <div className="form-grid-inner">
                  <div>
                    <label>Systolic BP</label>
                    <input type="number" name="systolic_bp" className="vital-input" required />
                  </div>
                  <div>
                    <label>Diastolic BP</label>
                    <input type="number" name="diastolic_bp" className="vital-input" required />
                  </div>
                </div>
                <button type="submit" className="btn-glow">Save Metrics</button>
              </form>
            </div>

            <div className="glass-card">
              <h3>Latest Vital Signs</h3>
              <p style={{ color: "var(--text-muted)", marginBottom: "1.5rem" }}>Recorded at {latestVitals ? latestVitals.time_recorded : 'N/A'}</p>
              
              {latestVitals ? (
                <>
                  <div style={{ display: 'flex', justifyContent: 'space-evenly', flexWrap: 'wrap', gap: '2rem' }}>
                    <div style={{ textAlign: "center" }}>
                      <div className="progress-circle" style={{ "--progress": `${Math.floor((latestVitals.heart_rate / 150) * 360)}deg`, "--bar-color": "var(--danger-red)" }}>
                        <span>{latestVitals.heart_rate}</span>
                      </div>
                      <p style={{ marginTop: "1rem", fontWeight: 600 }}>Heart Rate (BPM)</p>
                    </div>
                    
                    <div style={{ textAlign: "center" }}>
                      <div className="progress-circle" style={{ "--progress": `${Math.floor((latestVitals.oxygen_level / 100) * 360)}deg`, "--bar-color": "var(--primary-cyan)" }}>
                        <span>{latestVitals.oxygen_level}%</span>
                      </div>
                      <p style={{ marginTop: "1rem", fontWeight: 600 }}>SpO2 Oxygen</p>
                    </div>
                  </div>
                  
                  <div style={{ marginTop: "2rem", borderTop: "1px solid rgba(22,163,74,0.15)", paddingTop: "1.2rem" }}>
                    <p><strong>Blood Pressure:</strong> {latestVitals.systolic_bp} / {latestVitals.diastolic_bp} mmHg</p>
                  </div>
                </>
              ) : (
                <p>No vitals logged yet.</p>
              )}
            </div>
          </div>

          <div className="glass-card">
            <h3>Daily Nutritional Tracking</h3>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: "1.5rem" }}>
              
              {/* Protein Card */}
              <div style={{ background: "rgba(22, 163, 74, 0.04)", padding: "1.5rem", borderRadius: "var(--border-radius-md)", border: "1px solid rgba(22, 163, 74, 0.15)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ margin: 0 }}>Protein</h4>
                  <span style={{ color: "var(--primary-cyan)", fontWeight: 700 }}>{Math.floor((nutrition.protein_current / nutrition.protein_target) * 100)}%</span>
                </div>
                <p style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0.5rem 0" }}>{nutrition.protein_current}g <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>/ {nutrition.protein_target}g</span></p>
                <div className="nutrition-track"><div className="nutrition-bar" style={{ width: `${(nutrition.protein_current / nutrition.protein_target) * 100}%` }}></div></div>
              </div>

              {/* Carbs Card */}
              <div style={{ background: "rgba(22, 163, 74, 0.04)", padding: "1.5rem", borderRadius: "var(--border-radius-md)", border: "1px solid rgba(22, 163, 74, 0.15)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ margin: 0 }}>Carbs</h4>
                  <span style={{ color: "var(--primary-cyan)", fontWeight: 700 }}>{Math.floor((nutrition.carbs_current / nutrition.carbs_target) * 100)}%</span>
                </div>
                <p style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0.5rem 0" }}>{nutrition.carbs_current}g <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>/ {nutrition.carbs_target}g</span></p>
                <div className="nutrition-track"><div className="nutrition-bar" style={{ width: `${(nutrition.carbs_current / nutrition.carbs_target) * 100}%` }}></div></div>
              </div>

              {/* Magnesium Card */}
              <div style={{ background: "rgba(22, 163, 74, 0.04)", padding: "1.5rem", borderRadius: "var(--border-radius-md)", border: "1px solid rgba(22, 163, 74, 0.15)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <h4 style={{ margin: 0 }}>Magnesium</h4>
                  <span style={{ color: "var(--primary-cyan)", fontWeight: 700 }}>{Math.floor((nutrition.magnesium_current / nutrition.magnesium_target) * 100)}%</span>
                </div>
                <p style={{ fontSize: "1.5rem", fontWeight: 700, margin: "0.5rem 0" }}>{nutrition.magnesium_current}mg <span style={{ fontSize: "0.9rem", fontWeight: 400, color: "var(--text-muted)" }}>/ {nutrition.magnesium_target}mg</span></p>
                <div className="nutrition-track"><div className="nutrition-bar" style={{ width: `${(nutrition.magnesium_current / nutrition.magnesium_target) * 100}%` }}></div></div>
              </div>

            </div>
          </div>
        </div>
      </div>
    </>
  );
}