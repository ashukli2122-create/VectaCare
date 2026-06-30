import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Plus, Calendar, Smile, Clock, Square, Trash2 } from 'lucide-react';

const CreateRoutinePage = () => {
  const navigate = useNavigate();

  // Form Fields State
  const [routineTitle, setRoutineTitle] = useState('');
  const [taskText, setTaskText] = useState('');
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  
  // Custom Time Selection States
  const [selectedHour, setSelectedHour] = useState('06');
  const [selectedMinute, setSelectedMinute] = useState('00');
  const [selectedPeriod, setSelectedPeriod] = useState('AM');

  // Preview List Array for tasks being bundled right now
  const [previewTasksList, setPreviewTasksList] = useState([]);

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
    '🌅','🏃','🧘','💧','🍳','💊','📚','🏋️','🍎','🧼','🛌','✨','🚶','🍵','💪','📝'
  ];

  const hoursArray = Array.from({ length: 12 }, (_, i) => String(i + 1).padStart(2, '0'));
  const minutesArray = Array.from({ length: 60 }, (_, i) => String(i).padStart(2, '0'));

  const handleSelectEmoji = (emoji) => {
    setTaskText(prev => prev + emoji);
  };

  // Push individual generated element from left editor input panel to right live display list preview area
  const handleAddTaskToPreview = () => {
    if (!taskText.trim()) {
      alert("Please specify a task name or details.");
      return;
    }
    
    const finalTimeStr = `${selectedHour}:${selectedMinute} ${selectedPeriod}`;
    const newTaskItem = {
      time: finalTimeStr,
      text: taskText.trim()
    };

    setPreviewTasksList(prev => [...prev, newTaskItem]);
    
    // Reset individual line-item text field inputs
    setTaskText('');
    setShowEmojiPicker(false);
  };

  // Delete option from right side live list draft stack
  const handleRemoveTaskFromPreview = (indexToRemove) => {
    setPreviewTasksList(prev => prev.filter((_, idx) => idx !== indexToRemove));
  };

  // Final confirmation: packages the entire routine block and saves to localStorage
  const handleFinalApplyRoutine = () => {
    const finalTitle = routineTitle.trim() || "My Custom Routine";
    
    if (previewTasksList.length === 0) {
      alert("Please add at least one task item to your custom routine before applying.");
      return;
    }

    // Retrieve active global dashboard lists
    const existingSaved = localStorage.getItem('user_active_routines_list');
    const routinesList = existingSaved ? JSON.parse(existingSaved) : [];

    // Bundle new custom routine object
    const newCustomRoutineBlock = {
      title: finalTitle,
      tasks: previewTasksList,
      completed: {}
    };

    // Append and save back to storage
    const updatedRoutinesList = [...routinesList, newCustomRoutineBlock];
    localStorage.setItem('user_active_routines_list', JSON.stringify(updatedRoutinesList));

    // Redirect user directly back to dashboard routine screen workspace view
    navigate(-1); 
  };

  return (
    <div style={styles.pageWrapper}>
      {/* HEADER CONTROL BAR */}
      <header style={styles.topHeaderControlBar}>
        <button style={styles.backLinkBtn} onClick={() => navigate(-1)}>
          <ChevronLeft size={18} />
          <span>Cancel & Exit</span>
        </button>
        <h1 style={styles.pageMainTitleHeader}>Custom Routine Canvas Builder</h1>
      </header>

      {/* TWO COLUMN CONTENT LAYOUT SCREEN SPLIT */}
      <div style={styles.splitWorkspaceLayoutContainer}>
        
        {/* LEFT COLUMN PANEL: EDITOR INPUT FIELDS CONTROL */}
        <div style={styles.leftInputPanelWorkspace}>
          <div style={styles.inputFieldGroupBlock}>
            <label style={styles.inputFormTitleLabel}>Routine Template Name</label>
            <input 
              type="text"
              placeholder="e.g., Ultimate Hydration Track, Morning Grind"
              value={routineTitle}
              onChange={(e) => setRoutineTitle(e.target.value)}
              style={styles.formInputFieldTextInput}
            />
          </div>

          <div style={styles.inputFieldGroupBlock}>
            <label style={styles.inputFormTitleLabel}>Task Name / Habit Details</label>
            <div style={styles.inputWithIconContainer}>
              <input 
                type="text"
                placeholder="e.g., Drink 500 ml water after waking"
                value={taskText}
                onChange={(e) => setTaskText(e.target.value)}
                style={styles.formInputFieldTextInput}
              />
              <button 
                type="button" 
                onClick={() => setShowEmojiPicker(!showEmojiPicker)} 
                style={styles.emojiTriggerInlineButton}
              >
                <Smile size={20} color="#059669" />
              </button>
            </div>

            {showEmojiPicker && (
              <div style={styles.emojiGridScrollDropdown}>
                {emojisList.map((emo, idx) => (
                  <span key={idx} onClick={() => handleSelectEmoji(emo)} style={styles.emojiGridDisplayItem}>
                    {emo}
                  </span>
                ))}
              </div>
            )}
          </div>

          <div style={styles.inputFieldGroupBlock}>
            <label style={styles.inputFormTitleLabel}>Set Task Schedule Time</label>
            <div style={styles.alarmClockSelectionContainer}>
              <div style={styles.clockScrollContainerColumn}>
                {hoursArray.map(hr => (
                  <div 
                    key={hr} 
                    onClick={() => setSelectedHour(hr)}
                    style={{
                      ...styles.clockScrollSelectionItem,
                      backgroundColor: selectedHour === hr ? '#059669' : 'transparent',
                      color: selectedHour === hr ? '#ffffff' : '#475569',
                      fontWeight: selectedHour === hr ? '700' : '500'
                    }}
                  >
                    {hr}
                  </div>
                ))}
              </div>

              <div style={styles.clockScrollingDivider}>:</div>

              <div style={styles.clockScrollContainerColumn}>
                {minutesArray.map(mn => (
                  <div 
                    key={mn} 
                    onClick={() => setSelectedMinute(mn)}
                    style={{
                      ...styles.clockScrollSelectionItem,
                      backgroundColor: selectedMinute === mn ? '#059669' : 'transparent',
                      color: selectedMinute === mn ? '#ffffff' : '#475569',
                      fontWeight: selectedMinute === mn ? '700' : '500'
                    }}
                  >
                    {mn}
                  </div>
                ))}
              </div>

              <div style={styles.periodSelectToggleStackColumn}>
                <button 
                  type="button"
                  onClick={() => setSelectedPeriod('AM')}
                  style={{
                    ...styles.periodSelectionButtonState,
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
                    ...styles.periodSelectionButtonState,
                    backgroundColor: selectedPeriod === 'PM' ? '#059669' : '#f1f5f9',
                    color: selectedPeriod === 'PM' ? '#ffffff' : '#475569'
                  }}
                >
                  PM
                </button>
              </div>
            </div>
          </div>

          <button style={styles.actionButtonAppendTaskLineItem} onClick={handleAddTaskToPreview}>
            <Plus size={18} />
            <span>Add Task Entry</span>
          </button>
        </div>

        {/* RIGHT COLUMN PANEL: LIVE INTERACTIVE ROUTINE WORKSPACE PREVIEW CARD */}
        <div style={styles.rightPreviewCardDisplayPanel}>
          <div style={styles.liveStickyLabelBadge}>Live Preview Layout Monitor</div>
          
          <div style={styles.workspaceDisplayCardMockupFrame}>
            <div style={styles.cardIdentificationRowHeader}>
              <div style={styles.headerTitleGroupRow}>
                <div style={styles.calendarGraphicBoxWrapperIcon}>
                  <Calendar size={20} color="#059669" />
                </div>
                <h2 style={styles.routineTitleHeadingLabel}>
                  {routineTitle.trim() || "Untitled Custom Routine Template"}
                </h2>
              </div>
            </div>

            {previewTasksList.length > 0 ? (
              <div style={styles.timelineVerticalStackLayoutScroll}>
                {previewTasksList.map((task, idx) => (
                  <div key={idx} style={styles.timelineRowElementPreviewCard}>
                    <div style={styles.checkboxMarkerContainerBoxIcon}>
                      <Square size={20} color="#94a3b8" />
                    </div>
                    <div style={styles.taskDataColumnLayoutDetails}>
                      <span style={styles.taskTimeLabelHighlightStr}>
                        {task.time}
                      </span>
                      <span style={styles.taskBodyDescriptionContentParagraph}>
                        {task.text}
                      </span>
                    </div>
                    <button 
                      style={styles.removeItemMiniTrashButtonInline}
                      onClick={() => handleRemoveTaskFromPreview(idx)}
                      title="Remove from block layout"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div style={styles.emptyStatePreviewFillerContainer}>
                <Clock size={40} color="#cbd5e1" strokeWidth={1.5} />
                <p style={styles.emptyPreviewStateInstructionsTextParagraph}>
                  Your custom card stack tasks will be generated dynamically over here in real-time as you type and add items.
                </p>
              </div>
            )}

            <button style={styles.cardFooterSubmitApplyActionPillButton} onClick={handleFinalApplyRoutine}>
              <span>Apply Routine Framework</span>
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

const styles = {
  pageWrapper: { display: 'flex', flexDirection: 'column', width: '100vw', height: '100vh', backgroundColor: '#f8fafc', fontFamily: 'Inter, system-ui, -apple-system, sans-serif', overflow: 'hidden' },
  topHeaderControlBar: { height: '65px', backgroundColor: '#ffffff', borderBottom: '1px solid #e2e8f0', display: 'flex', alignItems: 'center', padding: '0 32px', boxSizing: 'border-box', flexShrink: 0, position: 'relative' },
  backLinkBtn: { display: 'flex', alignItems: 'center', gap: '6px', background: 'none', border: 'none', color: '#64748b', fontSize: '0.95rem', fontWeight: '600', cursor: 'pointer', position: 'absolute', left: '32px' },
  pageMainTitleHeader: { width: '100%', textAlign: 'center', fontSize: '1.15rem', fontWeight: '800', color: '#0f172a', margin: 0 },
  
  splitWorkspaceLayoutContainer: { flex: 1, display: 'flex', width: '100%', overflow: 'hidden', boxSizing: 'border-box' },
  
  // LEFT INPUT PANEL FORM CONTAINER WORKSPACE DESIGN STYLE SETTINGS
  leftInputPanelWorkspace: { width: '45%', borderRight: '1px solid #e2e8f0', backgroundColor: '#ffffff', padding: '40px', display: 'flex', flexDirection: 'column', gap: '28px', overflowY: 'auto', boxSizing: 'border-box' },
  inputFieldGroupBlock: { display: 'flex', flexDirection: 'column', gap: '8px', position: 'relative', width: '100%' },
  inputFormTitleLabel: { fontSize: '0.8rem', fontWeight: '700', color: '#475569', textTransform: 'uppercase', letterSpacing: '0.05em' },
  formInputFieldTextInput: { width: '100%', padding: '14px 16px', borderRadius: '14px', border: '1px solid #cbd5e1', backgroundColor: '#f8fafc', fontSize: '0.98rem', fontWeight: '500', outline: 'none', boxSizing: 'border-box', transition: 'border-color 0.15s' },
  inputWithIconContainer: { display: 'flex', alignItems: 'center', position: 'relative', width: '100%' },
  emojiTriggerInlineButton: { position: 'absolute', right: '14px', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center' },
  
  // WHATSAPP INSPIRED SCROLL VIEW CONTAINER
  emojiGridScrollDropdown: { display: 'grid', gridTemplateColumns: 'repeat(8, 1fr)', gap: '8px', padding: '12px', backgroundColor: '#ffffff', border: '1px solid #e2e8f0', borderRadius: '14px', boxSizing: 'border-box', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.05)', maxHeight: '150px', overflowY: 'auto', marginTop: '6px', zIndex: 10 },
  emojiGridDisplayItem: { fontSize: '1.35rem', textAlign: 'center', cursor: 'pointer', padding: '4px', borderRadius: '8px', transition: 'background 0.15s' },
  
  // ALARM CLOCK LAYOUT ALIGNMENT CONTROLS
  alarmClockSelectionContainer: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', backgroundColor: '#f8fafc', padding: '16px', borderRadius: '18px', border: '1px solid #e2e8f0', height: '140px', boxSizing: 'border-box', marginTop: '4px' },
  clockScrollContainerColumn: { display: 'flex', flexDirection: 'column', overflowY: 'auto', width: '60px', height: '110px', gap: '4px' },
  clockScrollSelectionItem: { padding: '6px 0', textAlign: 'center', fontSize: '1.05rem', borderRadius: '8px', cursor: 'pointer', transition: 'all 0.1s' },
  clockScrollingDivider: { fontSize: '1.5rem', fontWeight: '800', color: '#cbd5e1' },
  periodSelectToggleStackColumn: { display: 'flex', flexDirection: 'column', gap: '6px' },
  periodSelectionButtonState: { border: 'none', padding: '10px 16px', borderRadius: '8px', fontWeight: '700', fontSize: '0.82rem', cursor: 'pointer', transition: 'all 0.15s' },
  
  actionButtonAppendTaskLineItem: { display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', backgroundColor: '#059669', color: '#ffffff', border: 'none', borderRadius: '16px', padding: '14px 0', fontSize: '0.98rem', fontWeight: '700', cursor: 'pointer', width: '100%', boxSizing: 'border-box', marginTop: '10px', boxShadow: '0 4px 12px rgba(5, 150, 105, 0.15)' },

  // RIGHT PANEL SCREEN AREA DISPLAY WRAPPER SETTINGS
  rightPreviewCardDisplayPanel: { width: '55%', backgroundColor: '#f1f5f9', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflowY: 'auto', boxSizing: 'border-box' },
  liveStickyLabelBadge: { position: 'absolute', top: '24px', left: '24px', backgroundColor: '#cbd5e1', color: '#475569', fontSize: '0.78rem', fontWeight: '700', padding: '6px 14px', borderRadius: '20px', textTransform: 'uppercase', letterSpacing: '0.04em' },
  
  // LIVE PREVIEW CARD CONTAINER DOCK MOCKUP FRAME
  workspaceDisplayCardMockupFrame: { backgroundColor: '#ffffff', width: '100%', maxWidth: '420px', borderRadius: '24px', border: '1px solid #e2e8f0', boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.04)', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px', boxSizing: 'border-box', minHeight: '480px', maxHeight: '90%' },
  cardIdentificationRowHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #f1f5f9', paddingBottom: '14px' },
  headerTitleGroupRow: { display: 'flex', alignItems: 'center', gap: '10px', width: '100%' },
  calendarGraphicBoxWrapperIcon: { width: '34px', height: '34px', borderRadius: '10px', backgroundColor: '#e6f4ea', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 },
  routineTitleHeadingLabel: { fontSize: '1.1rem', fontWeight: '800', color: '#0f172a', margin: 0, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', flex: 1 },
  
  timelineVerticalStackLayoutScroll: { display: 'flex', flexDirection: 'column', gap: '10px', flex: 1, overflowY: 'auto', paddingRight: '4px' },
  timelineRowElementPreviewCard: { display: 'flex', alignItems: 'center', gap: '12px', padding: '14px 16px', borderRadius: '14px', border: '1px solid #e2e8f0', backgroundColor: '#ffffff', boxSizing: 'border-box', position: 'relative' },
  checkboxMarkerContainerBoxIcon: { display: 'flex', alignItems: 'center', justifyContent: 'center' },
  taskDataColumnLayoutDetails: { display: 'flex', flexDirection: 'column', gap: '2px', flex: 1 },
  taskTimeLabelHighlightStr: { fontSize: '0.88rem', fontWeight: '700', color: '#059669' },
  taskBodyDescriptionContentParagraph: { fontSize: '0.94rem', fontWeight: '500', color: '#334155', lineHeight: '1.4' },
  removeItemMiniTrashButtonInline: { background: 'none', border: 'none', color: '#94a3b8', cursor: 'pointer', padding: '4px', borderRadius: '6px', ':hover': { color: '#ef4444' } },

  emptyStatePreviewFillerContainer: { flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: '12px', padding: '0 20px', textAlign: 'center' },
  emptyPreviewStateInstructionsTextParagraph: { fontSize: '0.9rem', color: '#94a3b8', lineHeight: '1.5', margin: 0 },

  cardFooterSubmitApplyActionPillButton: { display: 'flex', alignItems: 'center', justifyContent: 'center', backgroundColor: '#e6f4ea', color: '#059669', border: '1px solid #a7f3d0', borderRadius: '14px', padding: '14px', fontSize: '0.95rem', fontWeight: '700', cursor: 'pointer', width: '100%', boxSizing: 'border-box', transition: 'all 0.15s', marginTop: 'auto' }
};

export default CreateRoutinePage;