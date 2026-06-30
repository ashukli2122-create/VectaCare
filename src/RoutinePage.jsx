import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, Trash2, Calendar, CheckSquare, Square, Smile, X, Check, AlertTriangle, BellRing } from 'lucide-react';

const RoutinePage = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // Multi-routine state storage array
  const [routinesList, setRoutinesList] = useState(() => {
    const saved = localStorage.getItem('user_active_routines_list');
    return saved ? JSON.parse(saved) : [];
  });

  // Modal UI States
  const [isHabitModalOpen, setIsHabitModalOpen] = useState(false);
  const [isSavedModalOpen, setIsSavedModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  
  const [targetRoutineIndex, setTargetRoutineIndex] = useState(null);
  
  // Custom Form Data Fields
  const [modalTaskText, setModalTaskText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [selectedHour, setSelectedHour] = useState('06');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('AM');

  // Alarm states
  const [isAlarmActive, setIsAlarmActive] = useState(false);
  const [activeAlarmDetails, setActiveAlarmDetails] = useState(null);
  const [snoozeData, setSnoozeData] = useState(null);
  const alarmAudioRef = useRef(null);
  const [triggeredAlarms] = useState(() => new Set());

  // WhatsApp-inspired extended emoji package bundle
  const emojisList = [
    '😀','😃','😄','😁','😆','😅','😂','🤣','😊','😇','🙂','🙃','😉','😌','😍','🥰',
    '😘','😗','😙','😚','😋','😛','😝','😜','🤪','🤨','🧐','🤓','😎','🤩','🥳','😏',
    '😒','😞','😔','😟','😕','🙁','☹️','😣','😖','😫','😩','🥺','😢','😭','😤','😠',
    '😡','🤬','🤯','😳','🥵','🥶','😱','😨','😰','😥','😓','🤗','🤔','🤭','🤫','🤥',
    '😶','😐','😑','😬','🙄','😯','😦','😧','😮','😲','🥱','😴','🤤','😪','😵','🤐',
    '🥴','🤢','🤮','🤧','😷','🤒','🤕','🤑','🤠','😈','👿','👹','👺','🤡','👻','💀',
    '☠️','👽','👾','🤖','🎃','😺','😸','😹','😻','😼','😽','🙀','😿','😾','👋','🤚',
    '🖐️','✋','🖖','👌','🤏','✌️','🤞','🤟','🤘','🤙','👈','👉','👆','🖕','👇','☝️',
    '👍','👎','✊','👊','🤛','🤜','👏','🙌','👐','🤲','🤝','🙏','✍️','💅','🤳','💪',
    '🦾','🦿','🦵','🦶','👂','🦻','👃','🧠','🦷','🦴','👀','👁️','👅','👄','💋','🩸',
    '🌅','🏃','🧘','💧','🍳','💊','📚','🏋️','🍎','🧼','🛌','✨','🚶','🍵','💪','📝',
    '🚴','🧗','🎯','🎨','🎬','🎤','🎧','🎼','🎹','🥁','🎷','🎸','🎺','🎲','🎳','🎮',
    '🚗','🛵','🚲','🏠','🏢','🏥','🏪','🏫','🪵','⛺','⚡','🔥','🌟','⛅','☁️','🌧️'
  ];

  const hoursArray = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
  const minutesArray = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

  // Initialize audio object once component mounts
  useEffect(() => {
    alarmAudioRef.current = new Audio("/img/mixkit-digital-clock-digital-alarm-buzzer-992.wav");
    alarmAudioRef.current.loop = true;
    
    return () => {
      if (alarmAudioRef.current) {
        alarmAudioRef.current.pause();
      }
    };
  }, []);

  // Sync and Append Incoming Routines securely
  useEffect(() => {
    const incomingRoutine = location.state?.selectedRoutine || null;
    if (incomingRoutine) {
      setRoutinesList(prevList => {
        const exists = prevList.some(r => r.title === incomingRoutine.title);
        if (exists) return prevList;

        const updated = [...prevList, {
          title: incomingRoutine.title,
          tasks: incomingRoutine.tasks || [],
          completed: {}
        }];
        localStorage.setItem('user_active_routines_list', JSON.stringify(updated));
        return updated;
      });
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  // BACKGROUND TIMER: Checks every second to match routines with the system clock
  useEffect(() => {
    const interval = setInterval(() => {
      if (isAlarmActive || snoozeData) return;

      const now = new Date();
      let hours = now.getHours();
      const minutes = String(now.getMinutes()).padStart(2, '0');
      const seconds = now.getSeconds();
      const period = hours >= 12 ? 'PM' : 'AM';
      
      hours = hours % 12;
      hours = hours ? hours : 12;
      const formattedHours = String(hours).padStart(2, '0');
      
      const currentTimeStr = `${formattedHours}:${minutes} ${period}`;

      if (seconds === 0) {
        triggeredAlarms.clear();
      }

      routinesList.forEach((routine, rIdx) => {
        if (!routine.tasks) return;
        
        routine.tasks.forEach((task, tIdx) => {
          const isDone = !!routine.completed?.[tIdx];
          const taskTimeNormalized = task.time ? task.time.trim().toUpperCase() : "";
          const systemTimeNormalized = currentTimeStr.trim().toUpperCase();
          const alarmKey = `${rIdx}-${tIdx}`;

          if (taskTimeNormalized === systemTimeNormalized && !isDone && !triggeredAlarms.has(alarmKey)) {
            triggeredAlarms.add(alarmKey);
            setActiveAlarmDetails({ rIdx, tIdx, taskName: task.text });
            setIsAlarmActive(true);
            
            if (alarmAudioRef.current) {
              alarmAudioRef.current.play().catch(err => {
                console.log("Audio play blocked by browser sandbox restriction.", err);
              });
            }
          }
        });
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [routinesList, isAlarmActive, snoozeData, triggeredAlarms]);

  // Snooze timer
  useEffect(() => {
    if (!snoozeData) return;
    const timer = setTimeout(() => {
      setIsAlarmActive(true);
      alarmAudioRef.current?.play().catch(console.log);
      setSnoozeData(null);
    }, 60000);
    return () => clearTimeout(timer);
  }, [snoozeData]);

  // Handle Alarm Yes Response - Mark task as complete
  const handleAlarmYesResponse = () => {
    if (alarmAudioRef.current) {
      alarmAudioRef.current.pause();
      alarmAudioRef.current.currentTime = 0;
    }

    const { rIdx, tIdx } = activeAlarmDetails;
    
    setRoutinesList(prev => {
      const updated = [...prev];
      const currentCompleted = { ...updated[rIdx].completed };
      currentCompleted[tIdx] = true;
      updated[rIdx].completed = currentCompleted;
      localStorage.setItem('user_active_routines_list', JSON.stringify(updated));
      return updated;
    });

    setIsAlarmActive(false);
    setActiveAlarmDetails(null);
    
    setIsSavedModalOpen(true);
    setTimeout(() => setIsSavedModalOpen(false), 2000);
  };

  // Handle Alarm No Response - Snooze
  const handleAlarmNoResponse = () => {
    if (alarmAudioRef.current) {
      alarmAudioRef.current.pause();
      alarmAudioRef.current.currentTime = 0;
    }
    setIsAlarmActive(false);
    setSnoozeData({ retryAt: Date.now() + 60000 });
    setActiveAlarmDetails(null);
  };

  // Handle Done Click
  const handleDoneClick = () => {
    if (alarmAudioRef.current) {
      alarmAudioRef.current.pause();
      alarmAudioRef.current.currentTime = 0;
    }
    
    localStorage.setItem('user_active_routines_list', JSON.stringify(routinesList));
    setIsAlarmActive(false);
    setActiveAlarmDetails(null);
    setIsSavedModalOpen(false);
  };

  const openAddHabitModal = (routineIndex) => {
    setTargetRoutineIndex(routineIndex);
    setModalTaskText('');
    setShowEmojiPicker(false);
    setIsHabitModalOpen(true);
  };

  const handleSelectEmoji = (emoji) => {
    setModalTaskText(prev => prev + emoji);
  };

  const handleModalSubmit = () => {
    if (!modalTaskText.trim()) {
      alert("Please enter a habit description.");
      return;
    }
    const finalTimeStr = `${selectedHour}:${selectedMinute} ${selectedPeriod}`;
    
    setRoutinesList(prev => {
      const updated = [...prev];
      updated[targetRoutineIndex].tasks = [
        ...updated[targetRoutineIndex].tasks,
        { time: finalTimeStr, text: modalTaskText }
      ];
      localStorage.setItem('user_active_routines_list', JSON.stringify(updated));
      return updated;
    });

    setIsHabitModalOpen(false);
  };

  const toggleTaskCompletion = (routineIdx, taskIdx) => {
    setRoutinesList(prev => {
      const updated = [...prev];
      const currentCompleted = { ...updated[routineIdx].completed };
      currentCompleted[taskIdx] = !currentCompleted[taskIdx];
      updated[routineIdx].completed = currentCompleted;
      localStorage.setItem('user_active_routines_list', JSON.stringify(updated));
      return updated;
    });
  };

  const removeSpecificTask = (rIdx, tIdx) => {
    setRoutinesList(prev => {
      const updated = [...prev];
      updated[rIdx].tasks.splice(tIdx, 1);
      delete updated[rIdx].completed[tIdx];
      localStorage.setItem('user_active_routines_list', JSON.stringify(updated));
      return updated;
    });
  };

  const triggerRemovePrompt = (routineIndex) => {
    setTargetRoutineIndex(routineIndex);
    setIsDeleteModalOpen(true);
  };

  const confirmDeleteAction = () => {
    setRoutinesList(prev => {
      const updated = prev.filter((_, idx) => idx !== targetRoutineIndex);
      localStorage.setItem('user_active_routines_list', JSON.stringify(updated));
      return updated;
    });
    setIsDeleteModalOpen(false);
  };

  const cancelDeleteAction = () => {
    setIsDeleteModalOpen(false);
  };

  return (
    <div style={styles.pageWrapper}>
      <header style={styles.topHeaderControlBar}>
        <button style={styles.backLinkBtn} onClick={() => navigate('/home')}>
          <ChevronLeft size={18} />
          <span>Dashboard View</span>
        </button>

        <button style={styles.cornerDonePill} onClick={handleDoneClick}>
          <CheckSquare size={16} />
          <span>Done</span>
        </button>
      </header>

      <main style={styles.mainContainerContent}>
        {routinesList.length > 0 ? (
          <div style={styles.routinesResponsiveGrid}>
            {routinesList.map((routine, rIdx) => (
              <div key={rIdx} style={styles.workspaceDisplayCard}>
                <div style={styles.cardIdentificationRow}>
                  <div style={styles.headerTitleGroup}>
                    <div style={styles.calendarGraphicBox}>
                      <Calendar size={20} color="#059669" />
                    </div>
                    <h2 style={styles.routineTitleHeading}>{routine.title}</h2>
                  </div>
                  <button 
                    style={styles.cardDeleteIconButton} 
                    onClick={() => triggerRemovePrompt(rIdx)}
                    title="Remove Routine Window"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>

                {routine.tasks && routine.tasks.length > 0 ? (
                  <div style={styles.timelineVerticalStack}>
                    {routine.tasks.map((task, tIdx) => {
                      const isDone = !!routine.completed?.[tIdx];
                      return (
                        <div 
                          key={tIdx} 
                          style={{ 
                            ...styles.timelineRowElement, 
                            backgroundColor: isDone ? '#f8fafc' : '#ffffff',
                            opacity: isDone ? 0.7 : 1
                          }}
                          onClick={() => toggleTaskCompletion(rIdx, tIdx)}
                        >
                          <div style={styles.checkboxMarkerColumn}>
                            {isDone ? <CheckSquare size={20} color="#059669" /> : <Square size={20} color="#94a3b8" />}
                          </div>
                         
                          <div style={styles.taskDataColumn}>
                            <span style={{ 
                              ...styles.taskTimeLabel, 
                              color: isDone ? '#64748b' : '#059669',
                              textDecoration: isDone ? 'line-through' : 'none' 
                            }}>
                              {task.time}
                            </span>
                            <span style={{ 
                              ...styles.taskBodyDescription, 
                              color: isDone ? '#94a3b8' : '#334155',
                              textDecoration: isDone ? 'line-through' : 'none'
                            }}>
                              {task.text}
                            </span>
                          </div>
                          <button 
                            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', marginLeft: 'auto' }} 
                            onClick={(e) => { 
                              e.stopPropagation(); 
                              removeSpecificTask(rIdx, tIdx); 
                            }}
                          >
                            <X size={16} color="#ef4444" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                ) : (
                  <div style={styles.miniEmptyBox}>No habits present inside this monitor panel.</div>
                )}

                <button style={styles.cardAddHabitFooterButton} onClick={() => openAddHabitModal(rIdx)}>
                  <Plus size={16} />
                  <span>Add Habit to Profile</span>
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div style={styles.emptyStateContainerBox}>
            <div style={styles.emptyIconPlaceholder}>📋</div>
            <h3 style={styles.emptyTitleText}>No Active Routines Selected</h3>
            <p style={styles.emptySubtitleParagraph}>
              Your dashboard display layout window is empty. Go back and select "Apply Now" on your target schedules to monitor multiple workspaces simultaneously here.
            </p>
          </div>
        )}
      </main>

      {/* Alarm Modal */}
      {isAlarmActive && activeAlarmDetails && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalCard, maxWidth: '420px', textAlign: 'center', padding: '32px 24px', border: '3px solid #059669' }}>
            <div style={styles.statusAlarmBadgeCircle} className="alarm-ringing-animation">
              <BellRing size={32} color="#ffffff" />
            </div>
            <h2 style={{ ...styles.modalTitle, margin: '16px 0 4px 0', fontSize: '1.5rem', color: '#0f172a' }}>
              Routine Task Reminder!
            </h2>
            <p style={{ fontSize: '1.2rem', color: '#059669', fontWeight: '800', margin: '8px 0 20px 0', padding: '10px', backgroundColor: '#f0fdf4', borderRadius: '12px' }}>
              {activeAlarmDetails.taskName}
            </p>
            <p style={{ fontSize: '0.95rem', color: '#64748b', margin: '0 0 24px 0', fontWeight: '500' }}>
              Did you complete this task right now?
            </p>
            <div style={styles.dualActionRowButtons}>
              <button style={styles.alarmConfirmYesButton} onClick={handleAlarmYesResponse}>
                Yes
              </button>
              <button style={styles.alarmCancelNoButton} onClick={handleAlarmNoResponse}>
                No
              </button>
            </div>
          </div>
          <style>{`
            @keyframes ring {
              0% { transform: rotate(0); scale: 1; }
              5% { transform: rotate(15deg); scale: 1.1; }
              10% { transform: rotate(-15deg); }
              15% { transform: rotate(10deg); }
              20% { transform: rotate(-10deg); }
              25% { transform: rotate(0); scale: 1; }
              100% { transform: rotate(0); }
            }
            .alarm-ringing-animation { animation: ring 0.8s infinite ease-in-out; }
          `}</style>
        </div>
      )}

      {/* Create New Habit Modal */}
      {isHabitModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={styles.modalCard}>
            <div style={styles.modalHeader}>
              <h3 style={styles.modalTitle}>Create New Habit</h3>
              <button style={styles.modalCloseBtn} onClick={() => setIsHabitModalOpen(false)}>
                <X size={18} />
              </button>
            </div>

            <div style={styles.modalBody}>
              <label style={styles.inputLabel}>Task Name</label>
              <div style={styles.inputWithIconContainer}>
                <input 
                  type="text" 
                  placeholder="e.g., Drink water or Morning Meditation" 
                  value={modalTaskText}
                  onChange={(e) => setModalTaskText(e.target.value)}
                  style={styles.modalTextField}
                />
                <button 
                  type="button" 
                  onClick={() => setShowEmojiPicker(!showEmojiPicker)} 
                  style={styles.emojiTriggerButton}
                >
                  <Smile size={20} color="#059669" />
                </button>
              </div>

              {showEmojiPicker && (
                <div style={styles.emojiGridDropdown}>
                  {emojisList.map((emo, index) => (
                    <span key={index} onClick={() => handleSelectEmoji(emo)} style={styles.emojiGridItem}>
                      {emo}
                    </span>
                  ))}
                </div>
              )}

              <label style={styles.inputLabel}>Select Time</label>
              <div style={styles.alarmClockContainer}>
                <div style={styles.clockScrollColumn}>
                  {hoursArray.map(hr => (
                    <div 
                      key={hr} 
                      onClick={() => setSelectedHour(hr)}
                      style={{
                        ...styles.clockScrollItem,
                        backgroundColor: selectedHour === hr ? '#059669' : 'transparent',
                        color: selectedHour === hr ? '#ffffff' : '#475569',
                        fontWeight: selectedHour === hr ? '700' : '500'
                      }}
                    >
                      {hr}
                    </div>
                  ))}
                </div>

                <div style={styles.clockDivider}>:</div>

                <div style={styles.clockScrollColumn}>
                  {minutesArray.map(mn => (
                    <div 
                      key={mn} 
                      onClick={() => setSelectedMinute(mn)}
                      style={{
                        ...styles.clockScrollItem,
                        backgroundColor: selectedMinute === mn ? '#059669' : 'transparent',
                        color: selectedMinute === mn ? '#ffffff' : '#475569',
                        fontWeight: selectedMinute === mn ? '700' : '500'
                      }}
                    >
                      {mn}
                    </div>
                  ))}
                </div>

                <div style={styles.periodToggleStack}>
                  <button 
                    type="button"
                    onClick={() => setSelectedPeriod('AM')}
                    style={{
                      ...styles.periodButton,
                      backgroundColor: selectedPeriod === 'AM' ? '#059669' : '#f1f5f9',
                      color: selectedPeriod === 'AM' ? '#ffffff' : '#475569'
                    }}
                  >
                    AM
                  </button>
                  <button 
                    type="button"
                    onClick={() => setSelectedPeriod('PM')}
                    style={{
                      ...styles.periodButton,
                      backgroundColor: selectedPeriod === 'PM' ? '#059669' : '#f1f5f9',
                      color: selectedPeriod === 'PM' ? '#ffffff' : '#475569'
                    }}
                  >
                    PM
                  </button>
                </div>
              </div>
            </div>

            <div style={styles.modalFooter}>
              <button style={styles.modalSubmitButton} onClick={handleModalSubmit}>
                OK
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Success Modal */}
      {isSavedModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalCard, maxWidth: '380px', textAlign: 'center', padding: '32px 24px' }}>
            <div style={styles.statusSuccessBadgeCircle}>
              <Check size={28} color="#059669" strokeWidth={3} />
            </div>
            <h3 style={{ ...styles.modalTitle, margin: '12px 0 6px 0', fontSize: '1.25rem' }}>Status Notice</h3>
            <p style={{ fontSize: '1.05rem', color: '#059669', margin: '0', fontWeight: '700' }}>
              Task completed successfully!
            </p>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {isDeleteModalOpen && (
        <div style={styles.modalOverlay}>
          <div style={{ ...styles.modalCard, maxWidth: '400px', textAlign: 'center', padding: '32px 24px' }}>
            <div style={styles.statusDeleteBadgeCircle}>
              <AlertTriangle size={28} color="#ef4444" strokeWidth={2} />
            </div>
            <h3 style={{ ...styles.modalTitle, margin: '14px 0 8px 0', fontSize: '1.2rem' }}>Remove Routine</h3>
            <p style={{ fontSize: '0.98rem', color: '#64748b', margin: '0 0 24px 0', fontWeight: '500', lineHeight: '1.5' }}>
              Are you sure you want to remove this routine?
            </p>
            <div style={styles.dualActionRowButtons}>
              <button style={styles.confirmDeleteButtonPill} onClick={confirmDeleteAction}>
                Yes
              </button>
              <button style={styles.cancelDeleteButtonPill} onClick={cancelDeleteAction}>
                No
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const styles = {
  pageWrapper: {
    display: 'flex',
    flexDirection: 'column',
    width: '100vw',
    height: '100vh',
    backgroundColor: '#f8fafc',
    fontFamily: 'Inter, system-ui, -apple-system, sans-serif',
    overflow: 'hidden'
  },
  topHeaderControlBar: {
    height: '65px',
    backgroundColor: '#ffffff',
    borderBottom: '1px solid #e2e8f0',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0 32px',
    boxSizing: 'border-box',
    flexShrink: 0
  },
  backLinkBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    background: 'none',
    border: 'none',
    color: '#475569',
    fontSize: '0.95rem',
    fontWeight: '600',
    cursor: 'pointer'
  },
  cornerDonePill: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#059669',
    color: '#ffffff',
    border: 'none',
    borderRadius: '20px',
    padding: '8px 22px',
    fontSize: '0.88rem',
    fontWeight: '700',
    cursor: 'pointer'
  },
  mainContainerContent: {
    flex: 1,
    padding: '32px',
    overflowY: 'auto',
    boxSizing: 'border-box'
  },
  routinesResponsiveGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(360px, 1fr))',
    gap: '24px',
    alignItems: 'start',
    maxWidth: '1440px',
    margin: '0 auto'
  },
  workspaceDisplayCard: {
    backgroundColor: '#ffffff',
    borderRadius: '20px',
    border: '1px solid #e2e8f0',
    boxShadow: '0 4px 12px rgba(15, 23, 42, 0.015)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    boxSizing: 'border-box'
  },
  cardIdentificationRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottom: '1px solid #f1f5f9',
    paddingBottom: '14px'
  },
  headerTitleGroup: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px'
  },
  calendarGraphicBox: {
    width: '34px',
    height: '34px',
    borderRadius: '10px',
    backgroundColor: '#e6f4ea',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center'
  },
  routineTitleHeading: {
    fontSize: '1.1rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  cardDeleteIconButton: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    padding: '6px',
    borderRadius: '8px',
    transition: 'all 0.2s'
  },
  timelineVerticalStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px'
  },
  timelineRowElement: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '14px 16px',
    borderRadius: '12px',
    border: '1px solid #e2e8f0',
    cursor: 'pointer',
    boxSizing: 'border-box'
  },
  checkboxMarkerColumn: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: '2px'
  },
  taskDataColumn: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
    flex: 1
  },
  taskTimeLabel: {
    fontSize: '0.88rem',
    fontWeight: '700'
  },
  taskBodyDescription: {
    fontSize: '0.96rem',
    fontWeight: '500',
    lineHeight: '1.4'
  },
  cardAddHabitFooterButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '6px',
    backgroundColor: '#e6f4ea',
    color: '#059669',
    border: '1px solid #a7f3d0',
    borderRadius: '12px',
    padding: '12px',
    fontSize: '0.9rem',
    fontWeight: '700',
    cursor: 'pointer',
    width: '100%',
    boxSizing: 'border-box',
    transition: 'all 0.15s'
  },
  miniEmptyBox: {
    padding: '16px',
    color: '#94a3b8',
    fontSize: '0.9rem',
    textAlign: 'center',
    fontStyle: 'italic'
  },
  emptyStateContainerBox: {
    padding: '80px 20px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%'
  },
  emptyIconPlaceholder: {
    fontSize: '3rem',
    marginBottom: '16px'
  },
  emptyTitleText: {
    fontSize: '1.25rem',
    fontWeight: '700',
    color: '#475569',
    margin: '0 0 8px 0'
  },
  emptySubtitleParagraph: {
    fontSize: '0.98rem',
    color: '#94a3b8',
    maxWidth: '460px',
    margin: 0,
    lineHeight: '1.5'
  },
  modalOverlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100vw',
    height: '100vh',
    backgroundColor: 'rgba(15, 23, 42, 0.4)',
    backdropFilter: 'blur(4px)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 2000
  },
  modalCard: {
    backgroundColor: '#ffffff',
    width: '90%',
    maxWidth: '420px',
    borderRadius: '24px',
    boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1)',
    padding: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    boxSizing: 'border-box'
  },
  modalHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  modalTitle: {
    fontSize: '1.15rem',
    fontWeight: '800',
    color: '#0f172a',
    margin: 0
  },
  modalCloseBtn: {
    background: 'none',
    border: 'none',
    color: '#94a3b8',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    padding: '4px'
  },
  modalBody: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    position: 'relative'
  },
  inputLabel: {
    fontSize: '0.8rem',
    fontWeight: '700',
    color: '#475569',
    textTransform: 'uppercase',
    letterSpacing: '0.05em'
  },
  inputWithIconContainer: {
    display: 'flex',
    alignItems: 'center',
    position: 'relative',
    width: '100%'
  },
  modalTextField: {
    width: '100%',
    padding: '14px 48px 14px 16px',
    borderRadius: '14px',
    border: '1px solid #cbd5e1',
    backgroundColor: '#f8fafc',
    fontSize: '0.98rem',
    fontWeight: '500',
    outline: 'none',
    boxSizing: 'border-box'
  },
  emojiTriggerButton: {
    position: 'absolute',
    right: '14px',
    background: 'none',
    border: 'none',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center'
  },
  emojiGridDropdown: {
    display: 'grid',
    gridTemplateColumns: 'repeat(7, 1fr)',
    gap: '8px',
    padding: '12px',
    backgroundColor: '#ffffff',
    border: '1px solid #e2e8f0',
    borderRadius: '14px',
    boxSizing: 'border-box',
    boxShadow: '0 4px 12px rgba(0,0,0,0.05)',
    maxHeight: '160px',
    overflowY: 'auto'
  },
  emojiGridItem: {
    fontSize: '1.4rem',
    textAlign: 'center',
    cursor: 'pointer',
    padding: '4px',
    borderRadius: '8px',
    transition: 'background 0.15s'
  },
  alarmClockContainer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    backgroundColor: '#f8fafc',
    padding: '16px',
    borderRadius: '18px',
    border: '1px solid #e2e8f0',
    height: '130px',
    boxSizing: 'border-box'
  },
  clockScrollColumn: {
    display: 'flex',
    flexDirection: 'column',
    overflowY: 'auto',
    width: '55px',
    height: '100px',
    gap: '4px'
  },
  clockScrollItem: {
    padding: '6px 0',
    textAlign: 'center',
    fontSize: '1rem',
    borderRadius: '8px',
    cursor: 'pointer'
  },
  clockDivider: {
    fontSize: '1.4rem',
    fontWeight: '800',
    color: '#94a3b8'
  },
  periodToggleStack: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px'
  },
  periodButton: {
    border: 'none',
    padding: '8px 14px',
    borderRadius: '8px',
    fontWeight: '700',
    fontSize: '0.8rem',
    cursor: 'pointer'
  },
  modalFooter: {
    display: 'flex',
    justifyContent: 'center'
  },
  modalSubmitButton: {
    width: '100%',
    backgroundColor: '#e6f4ea',
    color: '#059669',
    border: '1px solid #a7f3d0',
    padding: '14px 0',
    borderRadius: '16px',
    fontSize: '0.98rem',
    fontWeight: '800',
    cursor: 'pointer'
  },
  statusSuccessBadgeCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#e6f4ea',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto'
  },
  statusDeleteBadgeCircle: {
    width: '56px',
    height: '56px',
    borderRadius: '50%',
    backgroundColor: '#fef2f2',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    margin: '0 auto'
  },
  dualActionRowButtons: {
    display: 'flex',
    gap: '12px',
    width: '100%',
    justifyContent: 'center'
  },
  confirmDeleteButtonPill: {
    flex: 1,
    backgroundColor: '#fef2f2',
    color: '#ef4444',
    border: '1px solid #fee2e2',
    padding: '12px 0',
    borderRadius: '14px',
    fontSize: '10'}
}  

export default RoutinePage;