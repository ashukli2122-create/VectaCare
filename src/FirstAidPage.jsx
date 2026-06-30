import React, { useState } from 'react';
import { ArrowLeft, Activity } from 'lucide-react';

const FirstAidPage = () => {
  const [selectedTopic, setSelectedTopic] = useState(null);

  // Complete Dataset with clean local directory paths
  const firstAidData = [
    {
      id: 'burns',
      title: 'First Aid for Minor Burns',
      steps: [
        { text: 'Hold the burned area under cool running water for 10-15 minutes immediately.', imgUrl: '/img/burns1.png' },
        { text: 'Do Not apply oil, butter, or toothpaste, as they trap heat and cause infection.', imgUrl: '/img/burns2.png' },
        { text: 'If blisters form on the skin, do Not pop or puncture them.', imgUrl: '/img/burns3.png' },
        { text: 'Apply a thin layer of Burnol or Aloe Vera gel and cover loosely with sterile gauze.', imgUrl: '/img/burns4.png' }
      ]
    },
    {
      id: 'scrapes',
      title: 'First Aid for Scrapes & Grazes',
      steps: [
        { text: 'Wash the scraped area with mild soap and water to remove dirt or debris.', imgUrl: '/img/scrapes1.png' },
        { text: 'Pat the area completely dry with a clean cloth.', imgUrl: '/img/scrapes2.png' },
        { text: 'Apply an antiseptic ointment to prevent infection.', imgUrl: '/img/scrapes3.png' },
        { text: 'Leave it open to heal, or apply a loose bandage if it rubs against clothing.', imgUrl: '/img/scrapes4.png' }
      ]
    },
    {
      id: 'cuts',
      title: 'First Aid for Cuts & Wounds',
      steps: [
        { text: 'Clean the wound gently under cool, running water.', imgUrl: '/img/cut1.png' },
        { text: 'Apply gentle pressure with a clean cloth to stop any bleeding.', imgUrl: '/img/cut2.png' },
        { text: 'Apply an antiseptic cream (e.g., Betadine) and cover with a sterile bandage.', imgUrl: '/img/cut3.png' },
        { text: 'Seek immediate medical attention if the bleeding does not stop.', imgUrl: '/img/cut4.png' }
      ]
    },
    {
      id: 'shock',
      title: 'First Aid for Electric Shock',
      steps: [
        { text: 'Do not touch the victim if they are still in contact with the electric current.', imgUrl: '/img/shock1.png' },
        { text: 'Turn off the main source of electricity (fuse box/switch) immediately.', imgUrl: '/img/shock2.png' },
        { text: 'If you can\'t turn it off, use a dry non-conducting object (wood, plastic broom) to push the person away.', imgUrl: '/img/shock3.png' },
        { text: 'Once safe, check breathing, call ambulance (108), and cover burns with a sterile cloth.', imgUrl: '/img/shock4.png' }
      ]     
    },
    {
      id: 'fractures',
      title: 'First Aid for Bone Fractures',
      steps: [
        { text: 'Do not try to realign or move the broken bone.', imgUrl: '/img/fracture1.png' },
        { text: 'Support the limb using a splint (rolled newspapers, wooden stick, cardboard) wrapped loosely with bandages.', imgUrl: '/img/fracture2.png' },
        { text: 'Apply an ice pack wrapped in cloth to reduce swelling.', imgUrl: '/img/fracture3.png' },
        { text: 'Keep the person still and transport them carefully to the hospital.', imgUrl: '/img/fracture4.png' }
      ]
    },
    {
      id: 'sprain',
      title: 'First Aid for Sprain (Moch)',
      steps: [
        { text: 'REST: Avoid putting weight on the injured joint.', imgUrl: '/img/sprain.png' },
        { text: 'ICE: Apply ice packs for 15-20 minutes (never apply ice directly to skin).', imgUrl: '/img/sprain2.png' },
        { text: 'COMPRESSION: Wrap the area with an elastic bandage snugly.', imgUrl: '/img/sprain3.png' },
        { text: 'ELEVATE: Keep the injured limb raised above heart level.', imgUrl: '/img/sprain4.png' }
      ]
    },
    {
      id: 'heatstroke',
      title: 'First Aid for Heat Stroke',
      steps: [
        { text: 'Move the person to a cool, shaded area or an air-conditioned room immediately.', imgUrl: '/img/heat1.png' },
        { text: 'Cool the person rapidly using cool damp sheets, sponge baths, or ice packs wrapped in towels under the armpits/neck.', imgUrl: '/img/heat2.png' },
        { text: 'Give them small sips of cool water or an ORS if they are conscious.', imgUrl: '/img/heat3.png' },
        { text: 'Call a doctor immediately if they are confused or faint.', imgUrl: '/img/heat4.png' }
      ]
    },
    {
      id: 'choking',
      title: 'First Aid for Choking',
      steps: [
        { text: 'Ask the person if they are choking and tell them you are going to help.', imgUrl: '/img/choke1.png' },
        { text: 'Give 5 sharp back blows between their shoulder blades with the heel of your hand while leaning them forward.', imgUrl: '/img/choke2.png' },
        { text: 'Give 5 abdominal thrusts (Heimlich maneuver) by placing your fist just above their belly button and pulling sharply inward and upward.', imgUrl: '/img/choke3.png' },
        { text: 'Call emergency services immediately if the object does not come out or if the person loses consciousness.', imgUrl: '/img/choke4.png' }
      ]
    },
    {
      id: 'bleeding',
      title: 'First Aid for Severe Bleeding',
      steps: [
        { text: 'Apply direct pressure immediately onto the wound using a clean cloth, sterile gauze, or your hands.', imgUrl: '/img/bol1.png' },
        { text: 'Keep constant pressure applied and do not lift the cloth to check the wound; if blood soaks through, place another cloth directly on top.', imgUrl: '/img/bol2.png' },
        { text: 'Have the person lie down flat and elevate the injured limb above the level of their heart if possible to slow the bleeding.', imgUrl: '/img/bol3.png' },
        { text: 'Call a doctor immediately if the bleeding is spurting, does not stop after 10 minutes of direct pressure, or if the person becomes dizzy and pale.', imgUrl: '/img/bol4.png' }
      ]
    }
  ];
  const styles = {
    pageContainer: {
      minHeight: '100vh',
      width: '100vw',
      backgroundColor: '#f2faf7',
      fontFamily: 'system-ui, -apple-system, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      padding: '110px 20px 50px 20px',
      boxSizing: 'border-box'
    },
    headerSection: {
      textAlign: 'center',
      marginBottom: '60px'
    },
    mainTitle: {
      fontSize: '2.5rem',
      fontWeight: '800',
      color: '#115e59',
      margin: '0 0 14px 0'
    },
    subTitle: {
      fontSize: '1.05rem',
      color: '#64748b',
      margin: 0
    },
    menuGrid: {
      display: 'flex',
      flexWrap: 'wrap',
      justifyContent: 'center',
      gap: '20px',
      maxWidth: '950px',
      width: '100%',
      marginTop: '10px'
    },
    capsulePill: {
      backgroundColor: '#ffffff',
      color: '#1e293b',
      padding: '16px 30px',
      fontSize: '1rem',
      fontWeight: '600',
      borderRadius: '50px',
      border: '2px solid #e2f2ed',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(5, 150, 105, 0.03)',
      display: 'flex',
      alignItems: 'center',
      gap: '10px',
      transition: 'transform 0.2s ease'
    },
    detailCanvas: {
      width: '100%',
      maxWidth: '750px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '24px'
    },
    isolatedHeaderPill: {
      backgroundColor: '#059669',
      color: '#ffffff',
      padding: '12px 32px',
      fontSize: '1.05rem',
      fontWeight: '700',
      borderRadius: '50px',
      boxShadow: '0 6px 15px rgba(5, 150, 105, 0.15)'
    },
    roundedRectangleBox: {
      width: '100%',
      backgroundColor: '#e5e7eb',
      boxSizing: 'border-box',
      borderRadius: '28px',
      padding: '30px',
      border: '2px solid #a7f3d0',
      boxShadow: '0 12px 30px rgba(4, 120, 87, 0.04)',
      display: 'flex',
      flexDirection: 'column',
      gap: '28px'
    },
    transparentScrollContainer: {
      display: 'flex',
      gap: '20px',
      overflowX: 'auto',
      width: '100%',
      padding: '5px 0',
      backgroundColor: 'transparent',
      border: 'none',
      boxSizing: 'border-box'
    },
    imageStepCard: {
      flex: '0 0 280px',
      backgroundColor: '#ffffff',
      borderRadius: '20px',
      overflow: 'hidden',
      boxShadow: '0 4px 12px rgba(0,0,0,0.06)',
      display: 'flex',
      flexDirection: 'column'
    },
    cardImageFrame: {
      width: '100%',
      height: '150px',
      objectFit: 'cover',
      backgroundColor: '#f1f5f9'
    },
    cardStepLabel: {
      padding: '12px',
      fontSize: '0.95rem',
      fontWeight: '700',
      color: '#059669',
      textAlign: 'center',
      backgroundColor: '#ffffff',
      borderTop: '1px solid #f1f5f9',
      margin: 0
    },
    textStepsListZone: {
      display: 'flex',
      flexDirection: 'column',
      gap: '16px'
    },
    stepRow: {
      display: 'flex',
      alignItems: 'flex-start',
      gap: '14px',
      paddingBottom: '14px',
      borderBottom: '1px dashed #cbd5e1'
    },
    stepNumberBadge: {
      width: '24px',
      height: '24px',
      backgroundColor: '#059669',
      color: '#ffffff',
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '700',
      fontSize: '0.85rem',
      flexShrink: 0,
      marginTop: '2px'
    },
    stepTextContent: {
      fontSize: '1.05rem',
      color: '#1e293b',
      lineHeight: '1.6',
      margin: 0,
      fontWeight: '500'
    },
    goBackButton: {
      display: 'flex',
      alignItems: 'center',
      gap: '8px',
      backgroundColor: '#1e293b',
      color: '#ffffff',
      border: 'none',
      padding: '14px 28px',
      fontSize: '0.95rem',
      fontWeight: '600',
      borderRadius: '50px',
      cursor: 'pointer',
      boxShadow: '0 4px 12px rgba(0,0,0,0.05)'
    }
  };

  return (
    <div style={styles.pageContainer}>
      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
      
      <div style={styles.headerSection}>
        <h1 style={styles.mainTitle}>Medical First Aid Guide</h1>
        <p style={styles.subTitle}>
          {selectedTopic 
            ? 'Swipe horizontally over the image track to view individual step visual guides.' 
            : 'Select an injury category to view critical solutions.'}
        </p>
      </div>

      {!selectedTopic ? (
        <div style={styles.menuGrid}>
          {firstAidData.map((topic) => (
            <button
              key={topic.id}
              onClick={() => setSelectedTopic(topic)}
              style={styles.capsulePill}
            >
              <Activity size={16} color="#059669" />
              <span>{topic.title}</span>
            </button>
          ))}
        </div>
      ) : (
        <div style={styles.detailCanvas}>
          
          <div style={styles.isolatedHeaderPill}>
            {selectedTopic.title}
          </div>

          <div style={styles.roundedRectangleBox}>
            
            <div className="no-scrollbar" style={styles.transparentScrollContainer}>
              {selectedTopic.steps.map((step, idx) => (
                <div key={idx} style={styles.imageStepCard}>
                  <img 
                    src={step.imgUrl}
                    alt={`Step Graphic Illustration ${idx + 1}`}
                    style={styles.cardImageFrame}
                  />
                  <p style={styles.cardStepLabel}>Step {idx + 1}</p>
                </div>
              ))}
            </div>

            <div style={styles.textStepsListZone}>
              {selectedTopic.steps.map((step, idx) => (
                <div key={idx} style={styles.stepRow}>
                  <div style={styles.stepNumberBadge}>{idx + 1}</div>
                  <p style={styles.stepTextContent}>{step.text}</p>
                </div>
              ))}
            </div>

          </div>

          <button onClick={() => setSelectedTopic(null)} style={styles.goBackButton}>
            <ArrowLeft size={16} />
            <span>Go Back</span>
          </button>
          
        </div>
      )}
    </div>
  );
};

export default FirstAidPage;