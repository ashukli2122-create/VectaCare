import React, { useState, useEffect } from 'react';

export default function LuminaClinic() {
  // ==========================================
  // 1. STATE & INITIALIZATION (localStorage)
  // ==========================================
  const [activePage, setActivePage] = useState('clinic'); // 'clinic' | 'schedule' | 'medications'
  const [flashMessage, setFlashMessage] = useState('');
  
  const [appointments, setAppointments] = useState(() => {
    const saved = localStorage.getItem('lumina_appointments');
    return saved ? JSON.parse(saved) : [
      {
        id: 1,
        doctor_name: "Dr. Evelyn Vance",
        specialty: "Cardiology",
        appointment_date: "2026-07-15",
        appointment_time: "10:30",
        location: "Sector 4-B, Glass Tower Suite 402",
        status: "Scheduled",
        reason_for_visit: "Routine baseline checkup.",
        follow_up_required: true
      }
    ];
  });

  const [medications, setMedications] = useState(() => {
    const saved = localStorage.getItem('lumina_medications');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Metformin HCL", unit: "mg", daily_quantity: 500, remaining_quantity: 45 }
    ];
  });

  // Form states
  const [apptForm, setApptForm] = useState({
    doctor_name: '', specialty: '', appointment_date: '', appointment_time: '', location: 'Main Campus Facility', reason_for_visit: '', follow_up_required: false
  });
  const [medForm, setMedForm] = useState({ name: '', unit: 'mg', daily_quantity: '', remaining_quantity: '' });

  useEffect(() => {
    localStorage.setItem('lumina_appointments', JSON.stringify(appointments));
  }, [appointments]);

  useEffect(() => {
    localStorage.setItem('lumina_medications', JSON.stringify(medications));
  }, [medications]);

  const triggerFlash = (msg) => {
    setFlashMessage(msg);
    setTimeout(() => setFlashMessage(''), 4000);
  };

  // ==========================================
  // 2. HANDLERS & LOGIC
  // ==========================================
  const handleCreateAppointment = (e) => {
    e.preventDefault();
    const newAppt = { ...apptForm, id: Date.now(), status: 'Scheduled' };
    setAppointments([...appointments, newAppt].sort((a,b) => new Date(a.appointment_date) - new Date(b.appointment_date)));
    triggerFlash(`Appointment successfully scheduled with ${apptForm.doctor_name}!`);
    setApptForm({ doctor_name: '', specialty: '', appointment_date: '', appointment_time: '', location: 'Main Campus Facility', reason_for_visit: '', follow_up_required: false });
    setActivePage('clinic');
  };

  const handleCancelAppointment = (id) => {
    setAppointments(appointments.map(appt => appt.id === id ? { ...appt, status: 'Cancelled' } : appt));
    triggerFlash("Appointment cancelled successfully.");
  };

  const handleAddMedication = (e) => {
    e.preventDefault();
    const newMed = {
      id: Date.now(),
      name: medForm.name,
      unit: medForm.unit,
      daily_quantity: parseInt(medForm.daily_quantity) || 0,
      remaining_quantity: parseInt(medForm.remaining_quantity) || 0
    };
    setMedications([...medications, newMed]);
    triggerFlash(`${medForm.name} registered into active regimen.`);
    setMedForm({ name: '', unit: 'mg', daily_quantity: '', remaining_quantity: '' });
  };

  const handleConsumeDose = (id) => {
    setMedications(medications.map(med => {
      if (med.id === id) {
        const nextQty = Math.max(0, med.remaining_quantity - 1);
        if (nextQty === 0) triggerFlash(`Warning: ${med.name} stock has run down to zero!`);
        return { ...med, remaining_quantity: nextQty };
      }
      return med;
    }));
  };

  // Aggregators
  const totalAppointments = appointments.length;
  const activeAppointments = appointments.filter(a => a.status === 'Scheduled').length;
  const followUpsNeeded = appointments.filter(a => a.follow_up_required && a.status === 'Scheduled').length;

  return (
    <div style={styles.body}>
      {/* Dynamic CSS styles injector inside JSX */}
      <style>{globalStyles}</style>

      {/* --- NAVIGATION BAR --- */}
      <nav style={styles.nav}>
        <span onClick={() => setActivePage('clinic')} style={{...styles.logo, cursor: 'pointer'}}>
          <i className="fas fa-plus-square"></i> VectaCare
        </span>
        <div style={styles.navLinks}>
          <button onClick={() => setActivePage('clinic')} className={`nav-btn ${activePage === 'clinic' ? 'active' : ''}`}>
            <i className="fas fa-hospital-alt" style={{marginRight: '6px'}}></i> Clinic Dashboard
          </button>
          <button onClick={() => setActivePage('schedule')} className={`nav-btn ${activePage === 'schedule' ? 'active' : ''}`}>
            <i className="fas fa-calendar-plus" style={{marginRight: '6px'}}></i> Schedule Session
          </button>
          <button onClick={() => setActivePage('medications')} className={`nav-btn ${activePage === 'medications' ? 'active' : ''}`}>
            <i className="fas fa-pills" style={{marginRight: '6px'}}></i> Medication Tracker
          </button>
          
        
        </div>
      </nav>

      <div style={styles.mainWrapper}>
        <div style={styles.container}>
          {/* Flash Alert Box */}
          {flashMessage && (
            <div style={styles.alert}>
              <i className="fas fa-check-circle" style={{ fontSize: '1.5rem' }}></i> {flashMessage}
            </div>
          )}

          {/* ==========================================
              PANEL 1: CLINIC COMMAND CENTER
             ========================================== */}
          {activePage === 'clinic' && (
            <>
              <h1 style={styles.h1}>
                <i className="fas fa-hospital-alt" style={{ color: '#16a34a', marginRight: '15px' }}></i>
                Clinic Command Center
              </h1>

              <div style={styles.grid3}>
                <div style={styles.glassCardRow}>
                  <div style={styles.iconBox}><i className="fas fa-calendar-check" style={{fontSize: '2rem', color: '#16a34a'}}></i></div>
                  <div><h3 style={styles.statNumber}>{totalAppointments}</h3><p style={styles.statLabel}>Total Bookings</p></div>
                </div>
                <div style={styles.glassCardRow}>
                  <div style={styles.iconBox}><i className="fas fa-clock" style={{fontSize: '2rem', color: '#16a34a'}}></i></div>
                  <div><h3 style={styles.statNumber}>{activeAppointments}</h3><p style={styles.statLabel}>Active / Upcoming</p></div>
                </div>
                <div style={styles.glassCardRow}>
                  <div style={{...styles.iconBox, borderColor: 'rgba(147, 51, 234, 0.25)'}}><i className="fas fa-notes-medical" style={{fontSize: '2rem', color: '#9333ea'}}></i></div>
                  <div><h3 style={styles.statNumber}>{followUpsNeeded}</h3><p style={styles.statLabel}>Follow-ups Tracked</p></div>
                </div>
              </div>

              <div className="glass-card" style={styles.glassCard}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '1rem' }}>
                  <div>
                    <h3 style={styles.h3}>Your Clinical Consultation Schedule</h3>
                    <p style={{ color: '#16a34a', marginBottom: 0 }}>Review past history, track upcoming checkups, and review diagnostic follow-up priorities.</p>
                  </div>
                  <button onClick={() => setActivePage('schedule')} style={styles.btnGlow}>
                    <i className="fas fa-calendar-plus"></i> Book New Session
                  </button>
                </div>

                {appointments.length > 0 ? (
                  <div style={{ overflowX: 'auto' }}>
                    <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left', color: '#15803d' }}>
                      <thead>
                        <tr style={{ borderBottom: '2px solid rgba(22, 163, 74, 0.25)', color: '#16a34a', textTransform: 'uppercase', fontSize: '0.85rem', letterSpacing: '1px' }}>
                          <th style={{ padding: '1rem' }}>Physician Details</th>
                          <th style={{ padding: '1rem' }}>Specialty Unit</th>
                          <th style={{ padding: '1rem' }}>Date & Time</th>
                          <th style={{ padding: '1rem' }}>Location / Room</th>
                          <th style={{ padding: '1rem' }}>Status</th>
                          <th style={{ padding: '1rem' }}>Priority Flag</th>
                          <th style={{ padding: '1rem', textAlign: 'right' }}>Actions</th>
                        </tr>
                      </thead>
                      <tbody>
                        {appointments.map((appt) => (
                          <tr key={appt.id} style={{ borderBottom: '1px solid rgba(22, 163, 74, 0.1)', background: 'rgba(22, 163, 74, 0.01)' }}>
                            <td style={{ padding: '1.2rem', fontWeight: 600, color: '#14532d' }}><i className="fas fa-user-md" style={{ marginRight: '8px', color: '#16a34a' }}></i>{appt.doctor_name}</td>
                            <td style={{ padding: '1.2rem', color: '#14532d' }}>{appt.specialty}</td>
                            <td style={{ padding: '1.2rem', color: '#14532d' }}>
                              <div><i className="far fa-calendar" style={{ marginRight: '6px', color: '#16a34a' }}></i>{appt.appointment_date}</div>
                              <div style={{ fontSize: '0.85rem', color: '#16a34a', marginTop: '2px' }}><i className="far fa-clock" style={{ marginRight: '6px' }}></i>{appt.appointment_time}</div>
                            </td>
                            <td style={{ padding: '1.2rem', fontSize: '0.95rem', color: '#14532d' }}><i className="fas fa-map-marker-alt" style={{ marginRight: '6px', color: '#dc2626', opacity: 0.8 }}></i>{appt.location}</td>
                            <td style={{ padding: '1.2rem' }}>
                              {appt.status === 'Scheduled' && <span style={styles.badgeInfo}>Confirmed</span>}
                              {appt.status === 'Completed' && <span style={styles.badgeActive}>Completed</span>}
                              {appt.status === 'Cancelled' && <span style={styles.badgeWarningCustom}>Cancelled</span>}
                            </td>
                            <td style={{ padding: '1.2rem' }}>
                              {appt.follow_up_required && appt.status !== 'Cancelled' ? (
                                <span style={styles.badgeWarning}><i className="fas fa-exclamation-triangle" style={{ marginRight: '5px' }}></i> Follow-Up</span>
                              ) : (
                                <span style={{ color: 'rgba(22, 163, 74, 0.5)', fontSize: '0.9rem' }}>Routine Baseline</span>
                              )}
                            </td>
                            <td style={{ padding: '1.2rem', textAlign: 'right' }}>
                              {appt.status === 'Scheduled' ? (
                                <button onClick={() => handleCancelAppointment(appt.id)} style={{ ...styles.btnGlow, ...styles.btnDanger, padding: '0.4rem 0.8rem', fontSize: '0.8rem', borderRadius: '8px' }}>Cancel</button>
                              ) : (
                                <span style={{ color: 'rgba(22, 163, 74, 0.4)', fontSize: '0.85rem' }}>No Action</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(22, 163, 74, 0.02)', borderRadius: '15px' }}>
                    <i className="fas fa-calendar-times" style={{ fontSize: '3.5rem', color: 'rgba(22, 163, 74, 0.2)', marginBottom: '1.5rem' }}></i>
                    <h4 style={{ color: '#16a34a' }}>No Clinic Appointments Discovered</h4>
                    <button onClick={() => setActivePage('schedule')} style={{ ...styles.btnGlow, marginTop: '1rem' }}><i className="fas fa-calendar-plus"></i> Initialize First Session</button>
                  </div>
                )}
              </div>
            </>
          )}

          {/* ==========================================
              PANEL 2: SCHEDULE CLINICAL SESSION
             ========================================== */}
          {activePage === 'schedule' && (
            <>
              <h1 style={styles.h1}><i className="fas fa-calendar-plus" style={{ color: '#16a34a', marginRight: '15px' }}></i>Schedule Clinical Session</h1>
              <p style={{ color: '#16a34a', marginBottom: '3rem', marginTop: '-1.5rem' }}>Initialize synchronization with institutional networks to allocate medical consulting blocks.</p>

              <div style={styles.grid2}>
                <div className="glass-card" style={styles.glassCard}>
                  <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid rgba(22, 163, 74, 0.1)', paddingBottom: '0.5rem' }}><i className="fas fa-file-medical" style={{ marginRight: '10px' }}></i>Consultation Specifications</h3>
                  
                  <form onSubmit={handleCreateAppointment}>
                    <div style={{ ...styles.grid2, gap: '1.5rem', marginBottom: '1rem' }}>
                      <div>
                        <label style={styles.label}>Target Medical Specialist</label>
                        <input type="text" required placeholder="e.g., Dr. Evelyn Vance" style={styles.input} value={apptForm.doctor_name} onChange={(e) => setApptForm({...apptForm, doctor_name: e.target.value})}/>
                      </div>
                      <div>
                        <label style={styles.label}>Clinical Department Unit</label>
                        <select required style={styles.input} value={apptForm.specialty} onChange={(e) => setApptForm({...apptForm, specialty: e.target.value})}>
                          <option value="" disabled>Select Medical Specialty</option>
                          <option value="Cardiology">Cardiology Unit (Heart Science)</option>
                          <option value="Neurology">Neurology Division (Brain & Nerves)</option>
                          <option value="Endocrinology">Endocrinology Unit (Metabolic Control)</option>
                          <option value="General Internal Medicine">General Internal Medicine</option>
                          <option value="Orthopedics">Orthopedics & Bone Health</option>
                          <option value="Sleep Pathology">Sleep Pathology Lab</option>
                        </select>
                      </div>
                    </div>

                    <div style={{ ...styles.grid2, gap: '1.5rem', marginBottom: '1rem' }}>
                      <div>
                        <label style={styles.label}>Allocation Date</label>
                        <input type="date" required style={styles.input} value={apptForm.appointment_date} onChange={(e) => setApptForm({...apptForm, appointment_date: e.target.value})}/>
                      </div>
                      <div>
                        <label style={styles.label}>Temporal Window</label>
                        <input type="time" required style={styles.input} value={apptForm.appointment_time} onChange={(e) => setApptForm({...apptForm, appointment_time: e.target.value})}/>
                      </div>
                    </div>

                    <label style={styles.label}>Clinical Campus Location / Room</label>
                    <input type="text" placeholder="e.g., Suite 402" style={styles.input} value={apptForm.location} onChange={(e) => setApptForm({...apptForm, location: e.target.value})}/>

                    <label style={styles.label}>Clinical Diagnostic Objectives</label>
                    <textarea rows="4" placeholder="State target conditions..." style={styles.textarea} required value={apptForm.reason_for_visit} onChange={(e) => setApptForm({...apptForm, reason_for_visit: e.target.value})}></textarea>

                    <div style={styles.checkboxWrapper}>
                      <input type="checkbox" id="follow_up" className="custom-checkbox" style={{width: '24px', height: '24px', accentColor: '#16a34a'}} checked={apptForm.follow_up_required} onChange={(e) => setApptForm({...apptForm, follow_up_required: e.target.checked})}/>
                      <label htmlFor="follow_up" style={{ margin: 0, cursor: 'pointer', color: '#16a34a' }}>Flag as Mandatory Follow-Up Session</label>
                    </div>

                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                      <button type="submit" style={{ ...styles.btnGlow, flex: 1 }}><i className="fas fa-check-circle"></i> Commit Allocation Block</button>
                      <button type="button" onClick={() => setActivePage('clinic')} style={{ ...styles.btnGlow, ...styles.btnDanger, padding: '1rem 1.5rem', borderRadius: '25px' }}><i className="fas fa-times"></i> Dismiss</button>
                    </div>
                  </form>
                </div>

                <div>
                  <div className="glass-card" style={{ ...styles.glassCard, background: 'rgba(22, 163, 74, 0.01)', borderColor: 'rgba(22, 163, 74, 0.15)' }}>
                    <h3 style={styles.h3}><i className="fas fa-shield-alt" style={{ marginRight: '10px' }}></i>Secure Framework Protocols</h3>
                    <p style={{ color: '#16a34a', fontSize: '0.95rem', lineHeight: '1.7', marginBottom: '1.5rem' }}>Lumina Systems directly interface with regional hospital network routing rules. Double check the allocation matrix before saving:</p>
                    <ul style={{ listStyle: 'none', paddingLeft: 0 }}>
                      <li style={{ marginBottom: '1.2rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <i className="fas fa-info-circle" style={{ color: '#16a34a', marginTop: '4px' }}></i>
                        <span style={{ fontSize: '0.9rem', color: '#15803d' }}><strong>Real-Time Sync:</strong> Calendar entries match live clinician openings directly.</span>
                      </li>
                      <li style={{ marginBottom: '1.2rem', display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                        <i className="fas fa-exclamation-triangle" style={{ color: '#ca8a04', marginTop: '4px' }}></i>
                        <span style={{ fontSize: '0.9rem', color: '#15803d' }}><strong>Cancellation Buffer:</strong> Session adjustments must happen 24 hours prior to slot validation.</span>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </>
          )}

          {/* ==========================================
              PANEL 3: MEDICATION TRACKER
             ========================================== */}
          {activePage === 'medications' && (
            <>
              <h1 style={styles.h1}><i className="fas fa-pills" style={{ color: '#16a34a', marginRight: '15px' }}></i>Medication Dashboard</h1>
              <p style={{ color: '#16a34a', marginBottom: '3rem', marginTop: '-1.5rem' }}>Monitor pharmaceutical regimens, dosage targets, and log counts dynamically.</p>

              <div style={styles.grid2}>
                <div>
                  <h3 style={{ ...styles.h3, marginBottom: '1.5rem' }}>Active Regimen Grid</h3>
                  {medications.length > 0 ? (
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                      {medications.map((med) => (
                        <div key={med.id} className="glass-card" style={{ ...styles.glassCard, marginBottom: 0, padding: '2rem', position: 'relative' }}>
                          <button onClick={() => handleConsumeDose(med.id)} style={styles.btnCornerAction}>
                            <i className="fas fa-minus-circle"></i> Log Dose (-1)
                          </button>
                          
                          <h4 style={{ marginBottom: '0.5rem', color: '#14532d', fontSize: '1.3rem' }}>
                            <i className="fas fa-prescription-bottle-alt" style={{ marginRight: '8px', color: '#16a34a' }}></i>{med.name}
                          </h4>
                          
                          <div style={{ display: 'flex', gap: '20px', marginTop: '1rem', borderTop: '1px solid rgba(22,163,74,0.1)', paddingTop: '1rem' }}>
                            <div>
                              <span style={styles.medLabel}>Daily Intake Target</span>
                              <strong style={{ color: '#14532d', fontSize: '1.1rem' }}>{med.daily_quantity} {med.unit} / Day</strong>
                            </div>
                            <div style={{ borderLeft: '1px solid rgba(22,163,74,0.1)', paddingLeft: '20px' }}>
                              <span style={styles.medLabel}>Current Stock Value</span>
                              <strong style={{ fontSize: '1.1rem', color: med.remaining_quantity <= 5 ? '#dc2626' : '#16a34a' }}>
                                {med.remaining_quantity} {med.unit} left
                              </strong>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div style={{ textAlign: 'center', padding: '4rem 2rem', background: 'rgba(22, 163, 74, 0.02)', borderRadius: '15px', border: '1px dashed rgba(22, 163, 74, 0.25)' }}>
                      <i className="fas fa-capsules" style={{ fontSize: '3.5rem', color: 'rgba(22, 163, 74, 0.2)', marginBottom: '1.5rem' }}></i>
                      <h4 style={{ color: '#16a34a' }}>No Tracked Medications Set</h4>
                      <p style={{ fontSize: '0.9rem', color: '#16a34a' }}>Incorporate prescriptions on the right to start logging metrics.</p>
                    </div>
                  )}
                </div>

                <div>
                  <div className="glass-card" style={styles.glassCard}>
                    <h3 style={{ ...styles.h3, marginBottom: '1.5rem', borderBottom: '1px solid rgba(22, 163, 74, 0.1)', paddingBottom: '0.5rem' }}>
                      <i className="fas fa-plus-circle" style={{ marginRight: '10px' }}></i>Incorporate Medication
                    </h3>
                    
                    <form onSubmit={handleAddMedication}>
                      <label style={styles.label}>Pharmaceutical Label / Name</label>
                      <input type="text" placeholder="e.g., Metformin HCL" style={styles.input} required value={medForm.name} onChange={(e) => setMedForm({...medForm, name: e.target.value})}/>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', marginBottom: '1rem' }}>
                        <div>
                          <label style={styles.label}>Measurement Unit</label>
                          <select style={styles.input} value={medForm.unit} onChange={(e) => setMedForm({...medForm, unit: e.target.value})}>
                            <option value="mg">mg (Milligrams)</option>
                            <option value="Pills">Pills / Tablets</option>
                            <option value="Capsules">Capsules</option>
                            <option value="ml">ml (Milliliters)</option>
                            <option value="Puffs">Puffs</option>
                            <option value="Drops">Drops</option>
                          </select>
                        </div>
                        <div>
                          <label style={styles.label}>Daily Target Qty</label>
                          <input type="number" min="1" placeholder="e.g., 2" style={styles.input} required value={medForm.daily_quantity} onChange={(e) => setMedForm({...medForm, daily_quantity: e.target.value})}/>
                        </div>
                      </div>

                      <label style={styles.label}>Total Volume / Stock Inventory Count</label>
                      <input type="number" min="0" placeholder="e.g., 60" style={styles.input} required value={medForm.remaining_quantity} onChange={(e) => setMedForm({...medForm, remaining_quantity: e.target.value})}/>

                      <button type="submit" style={{ ...styles.btnGlow, width: '100%' }}><i className="fas fa-save"></i> Register Regimen Entry</button>
                    </form>
                  </div>
                </div>
              </div>
            </>
          )}

        </div>
      </div>

      <footer style={styles.footer}>
        <p>&copy; 2026 Lumina Health Systems. Isolated Medical Console.</p>
      </footer>
    </div>
  );
}

// ==========================================
// 3. ARCHITECTURE STYLES (Inline UI Engine)
// ==========================================
const styles = {
  body: { background: 'linear-gradient(135deg, #ffffff 0%, #f0fdf4 100%)', color: '#15803d', minHeight: '100vh', display: 'flex', flexDirection: 'column', fontFamily: "'Inter', sans-serif" },
  nav: { background: 'rgba(255, 255, 255, 0.9)', backdropFilter: 'blur(15px)', padding: '1.2rem 4%', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid rgba(22, 163, 74, 0.25)', position: 'sticky', top: 0, zIndex: 1000, boxShadow: '0 4px 20px rgba(0,0,0,0.05)' },
  logo: { fontSize: '1.6rem', fontWeight: '700', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '12px', letterSpacing: '1px' },
  navLinks: { display: 'flex', gap: '1.2rem' },
  mainWrapper: { flex: 1, display: 'flex', flexDirection: 'column' },
  container: { flex: 1, padding: '3rem 5%', maxWidth: '1600px', margin: '0 auto', width: '100%', boxSizing: 'border-box' },
  h1: { fontSize: '2.8rem', borderBottom: '2px solid rgba(22, 163, 74, 0.1)', paddingBottom: '1rem', marginBottom: '2.5rem', fontWeight: 600, color: '#16a34a' },
  h3: { fontSize: '1.5rem', color: '#16a34a', fontWeight: 600, marginBottom: '1.5rem' },
  grid2: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '3rem' },
  grid3: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', marginBottom: '3rem' },
  glassCard: { background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(16px)', border: '1px solid rgba(22, 163, 74, 0.25)', borderRadius: '15px', padding: '2.5rem', boxShadow: '0 8px 32px 0 rgba(22, 163, 74, 0.08)', marginBottom: '2.5rem' },
  glassCardRow: { background: 'rgba(255, 255, 255, 0.85)', backdropFilter: 'blur(16px)', border: '1px solid rgba(22, 163, 74, 0.25)', borderRadius: '15px', padding: '1.5rem', display: 'flex', alignItems: 'center', gap: '20px', boxShadow: '0 8px 32px 0 rgba(22, 163, 74, 0.08)' },
  iconBox: { background: 'rgba(22, 163, 74, 0.05)', padding: '1rem', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.25)' },
  statNumber: { marginBottom: '0.2rem', fontSize: '1.8rem', color: '#16a34a', fontWeight: 600 },
  statLabel: { color: '#16a34a', marginBottom: 0, textTransform: 'uppercase', fontSize: '0.8rem', fontWeight: 600 },
  label: { display: 'block', marginBottom: '0.6rem', color: '#16a34a', fontSize: '0.95rem', letterSpacing: '0.5px', textTransform: 'uppercase', fontWeight: 600 },
  input: { width: '100%', padding: '1.2rem', marginBottom: '1.5rem', background: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(22, 163, 74, 0.2)', color: '#14532d', borderRadius: '8px', outline: 'none', fontSize: '1.05rem', boxSizing: 'border-box' },
  textarea: { width: '100%', padding: '1.2rem', marginBottom: '1.5rem', background: 'rgba(255, 255, 255, 0.9)', border: '1px solid rgba(22, 163, 74, 0.2)', color: '#14532d', borderRadius: '8px', outline: 'none', fontSize: '1.05rem', boxSizing: 'border-box', fontFamily: 'inherit' },
  checkboxWrapper: { display: 'flex', alignItems: 'center', gap: '15px', background: 'rgba(22, 163, 74, 0.02)', padding: '1.2rem', borderRadius: '8px', border: '1px solid rgba(22, 163, 74, 0.1)', marginBottom: '2.5rem' },
  btnGlow: { background: 'rgba(22, 163, 74, 0.05)', color: '#16a34a', border: '2px solid #16a34a', padding: '1rem 2rem', borderRadius: '25px', cursor: 'pointer', fontSize: '1.05rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1.5px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '10px', transition: 'all 0.3s ease' },
  btnDanger: { color: '#dc2626', borderColor: '#dc2626', background: 'rgba(220, 38, 38, 0.05)' },
  btnCornerAction: { position: 'absolute', top: '15px', right: '15px', background: 'rgba(22, 163, 74, 0.1)', color: '#16a34a', border: '1px solid rgba(22, 163, 74, 0.25)', padding: '0.5rem 0.9rem', borderRadius: '8px', fontSize: '0.85rem', fontWeight: '700', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '5px' },
  medLabel: { fontSize: '0.8rem', textTransform: 'uppercase', color: '#16a34a', fontWeight: '600', display: 'block' },
  alert: { padding: '1.2rem 1.5rem', borderRadius: '8px', marginBottom: '2rem', background: 'rgba(22, 163, 74, 0.1)', border: '1px solid #16a34a', color: '#16a34a', display: 'flex', alignItems: 'center', gap: '15px', fontSize: '1.05rem' },
  badgeInfo: { padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block', background: 'rgba(37, 99, 235, 0.1)', color: '#2563eb', border: '1px solid #2563eb' },
  badgeActive: { padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block', background: 'rgba(22, 163, 74, 0.1)', color: '#16a34a', border: '1px solid #16a34a' },
  badgeWarning: { padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block', background: 'rgba(202, 138, 4, 0.1)', color: '#ca8a04', border: '1px solid #ca8a04' },
  badgeWarningCustom: { padding: '0.4rem 1rem', borderRadius: '20px', fontSize: '0.85rem', fontWeight: '700', textTransform: 'uppercase', letterSpacing: '1px', display: 'inline-block', borderColor: '#dc2626', color: '#dc2626', background: 'rgba(220,38,38,0.05)', border: '1px solid #dc2626' },
  footer: { background: '#ffffff', padding: '2rem', textAlign: 'center', borderTop: '1px solid rgba(22, 163, 74, 0.25)', color: '#16a34a', marginTop: 'auto' }
};

// CSS transitions and states not natively supported inside standard object definitions
const globalStyles = `
  .nav-btn {
    color: #15803d; background: transparent; border: none; font-weight: 500; font-size: 0.95rem; 
    padding: 0.5rem 1rem; border-radius: 8px; cursor: pointer; transition: all 0.3s ease;
  }
  .nav-btn:hover, .nav-btn.active { color: #15803d; background: rgba(22, 163, 74, 0.1); font-weight: 600; }
  .glass-card { transition: transform 0.3s ease, box-shadow 0.3s ease; }
  .glass-card:hover { box-shadow: 0 12px 40px 0 rgba(22, 163, 74, 0.15) !important; transform: translateY(-5px); }
`;