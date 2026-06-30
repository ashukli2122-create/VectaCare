import React, { useState, useRef, useEffect } from 'react';
import { Search, Mic, MicOff, Send, ChevronUp, ChevronDown } from 'lucide-react';
import './ChatbotPage.css';

// Mapping common health/care shopping platforms
const SHOPPING_PLATFORMS = {
  skincare: "https://www.google.com/search?tbm=shop&q=best+skincare+products",
  haircare: "https://www.google.com/search?tbm=shop&q=healthy+haircare+products",
  diet: "https://www.google.com/search?tbm=shop&q=organic+diet+grocery+foods",
  medicine: "https://www.google.com/search?q=buy+medicines+online+trusted+pharmacy"
};


const Mainbot = () => {
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isFocused, setIsFocused] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [showKeypad, setShowKeypad] = useState(false);
  
  const chatStreamRef = useRef(null);
  const recognitionRef = useRef(null);

  // Auto-scroll chat to the bottom on new messages
  useEffect(() => {
    if (chatStreamRef.current) {
      chatStreamRef.current.scrollTop = chatStreamRef.current.scrollHeight;
    }
  }, [messages]);

  // Setup Web Speech API for the Microphone Button
  useEffect(() => {
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (SpeechRecognition) {
      const recognition = new SpeechRecognition();
      recognition.continuous = false;
      recognition.interimResults = false;
      recognition.lang = 'en-US';

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event) => {
        const transcript = event.results[0][0].transcript;
        setInput((prev) => (prev ? prev + ' ' + transcript : transcript));
      };

      recognition.onerror = (event) => {
        console.error("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
    }
  }, []);

  // Toggle voice typing
  const handleMicClick = () => {
    if (!recognitionRef.current) {
      alert("Voice recognition is not supported or permitted in this browser.");
      return;
    }
    if (isListening) {
      recognitionRef.current.stop();
    } else {
      recognitionRef.current.start();
    }
  };

  // Safe Clean text function to strip markdown stars, blocks, and formatting
  const cleanResponseText = (text) => {
    return text
      .replace(/\*\*+/g, '') // Strips all double asterisks (bolds)
      .replace(/\*+/g, '')   // Strips single asterisks
      .replace(/#+/g, '')    // Strips hashtag markdown headers
      .replace(/`+/g, '')    // Strips backticks
      .trim();
  };

  const handleSendMessage = async (e) => {
    if (e) e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    const newMessages = [...messages, { sender: 'user', text: userMessage }];
    setMessages(newMessages);
    setInput('');

    // Temporary thinking state for bot
    setMessages([...newMessages, { sender: 'bot', text: 'Typing...', isTyping: true }]);

    try {
      // Premium Gemini API Endpoint Configuration
      const apiKey = "AQ.Ab8RN6IqBn52AQ55wAiMiSFUdYf9vmIESAvZQ8Pok8Qlymly-w";
      const model = "gemini-2.5-flash"; 
      const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

      // Advanced instructions forcing topics, emojis, clean punctuation, and real YouTube links
      const systemInstruction = `You are MediBot AI, a premium virtual health, lifestyle, and routine advisor. 
Your tone is incredibly warm, enthusiastic, empathetic, and human. 

CRITICAL RULES:
1. ONLY discuss: Exercise routines/fitness (e.g., belly fat, height), Skincare/Haircare/Facial products (e.g., face wash for oily skin), Nutrition/Healthy Recipes, and basic First Aid.
2. For ANY other topic, politely refuse by saying: "I am your MediBot care assistant. I am optimized to help you with your exercise routines, skincare tracking, healthy food, and first aid. Let's get back to your health goals! 🌟"
3. FORMATTING: Use normal conversational paragraphs with clean, proper human punctuation. NEVER use raw markdown symbols like asterisks (**) or hashtags (#). 
4. EMOJIS: Freely use expressive, healthy emojis throughout your response (like 💪, 🥗, 🧴, ✨, 🩹, 🏃‍♂️) to make the text incredibly beautiful and attractive to read!
5. YOUTUBE LINKS: If the user asks for workouts, exercises, or healthy recipes, you MUST provide a direct, helpful YouTube search hyperlink at the end of your response using standard clean text.`;

      // FILTER SYSTEM: Detect if the user is asking about product links, shopping platforms, or medicines
      const lowerQuery = userMessage.toLowerCase();
      let shoppingLinkAppend = "";

      if (lowerQuery.includes('product') || lowerQuery.includes('shop') || lowerQuery.includes('buy') || lowerQuery.includes('link') || lowerQuery.includes('purchase') || lowerQuery.includes('store')) {
        if (lowerQuery.includes('skin')) {
          shoppingLinkAppend = `\n\nPRODUCT LINK REQUIREMENT: Smoothly provide this link for skincare browsing/shopping: ${SHOPPING_PLATFORMS.skincare}`;
        } else if (lowerQuery.includes('hair')) {
          shoppingLinkAppend = `\n\nPRODUCT LINK REQUIREMENT: Smoothly provide this link for haircare browsing/shopping: ${SHOPPING_PLATFORMS.haircare}`;
        } else if (lowerQuery.includes('diet') || lowerQuery.includes('food') || lowerQuery.includes('grocery') || lowerQuery.includes('recipe')) {
          shoppingLinkAppend = `\n\nPRODUCT LINK REQUIREMENT: Smoothly provide this link for healthy grocery and diet food item shopping: ${SHOPPING_PLATFORMS.diet}`;
        } else if (lowerQuery.includes('medicine') || lowerQuery.includes('pill') || lowerQuery.includes('pharma') || lowerQuery.includes('cream')) {
          shoppingLinkAppend = `\n\nPRODUCT LINK REQUIREMENT: Smoothly provide this link for looking up trusted medicines and healthcare platforms: ${SHOPPING_PLATFORMS.medicine}`;
        }
      }

      const finalizedInstruction = `${systemInstruction}${shoppingLinkAppend}\n\nRule: If a PRODUCT LINK REQUIREMENT is noted directly above, cleanly write a friendly recommendation line explaining the destination platform, and output the absolute link cleanly at the end of your message without markdown wrappers.`;

      const response = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          contents: [{ parts: [{ text: `${finalizedInstruction}\n\nUser Query: ${userMessage}` }] }]
        })
      });

      const data = await response.json();
      let botText = data?.candidates?.[0]?.content?.parts?.[0]?.text || "I'm having trouble connecting to my healthcare network right now. Please try again.";
      
      botText = cleanResponseText(botText);
      setMessages([...newMessages, { sender: 'bot', text: botText }]);
    } catch (error) {
      console.error("MediBot Network Failure:", error);
      setMessages([...newMessages, { sender: 'bot', text: "Connection error. Please check your network context." }]);
    }
  };

  // Keyboard Touch Interaction handler logic
  const handleKeyClick = (key) => {
    if (key === 'Enter') {
      handleSendMessage();
    } else if (key === 'Space') {
      setInput((prev) => prev + ' ');
    } else if (key === '⌫') {
      setInput((prev) => prev.slice(0, -1));
    } else {
      setInput((prev) => prev + key);
    }
  };

  return (
    <div className="page-wrapper">
      {/* Top Banner Header */}
      <header className="medi-top-banner">
        <div className="brand-logo-zone">
          <span className="brand-name-text">Medibot Ai</span>
        </div>
      </header>

      {/* Chat Stream Body */}
      <main className="chat-stream no-scrollbar" ref={chatStreamRef}>
        {messages.length === 0 ? (
          <div className="empty-state-notice"></div>
        ) : (
          messages.map((msg, index) => (
            <div 
              key={index} 
              className={msg.sender === 'user' ? 'chat-row-user' : 'chat-row-bot'}
              style={{
                display: 'flex',
                justifyContent: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                width: '100%'
              }}
            >
              <div 
                className={`animate-drop ${msg.sender === 'user' ? 'user-text-bubble' : 'bot-text-bubble'}`}
                style={msg.sender === 'bot' ? {
                  backgroundColor: '#f1f9f4',
                  color: '#1e293b',
                  padding: '12px 20px',
                  borderRadius: '20px 20px 20px 4px',
                  maxWidth: '70%',
                  fontSize: '0.95rem',
                  boxShadow: '0 2px 8px rgba(0, 0, 0, 0.02)',
                  border: '1px solid #e2e8f0',
                  lineHeight: '1.6',
                  fontStyle: msg.isTyping ? 'italic' : 'normal',
                  whiteSpace: 'pre-line'
                } : {}}
              >
                {msg.text}
              </div>
            </div>
          ))
        )}
      </main>

      {/* Control Bar Dock */}
      <footer className="bottom-dock-controls">
        <div className="form-bounding-box">
          <form onSubmit={handleSendMessage}>
            <div className={`pill-search-bar ${isFocused ? 'pulsing-glow-active' : ''}`}>
              <Search className="lens-icon" size={18} />
              
              <input
                type="text"
                className="raw-text-field"
                placeholder={isListening ? "Listening closely..." : "Ask about your routines, skincare, or workouts..."}
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                readOnly={showKeypad} /* Blocks browser system panel defaults if touch layout opens */
              />

              {/* Up/Down Chevron Toggle Button (To the left of mic button) */}
              <button
                type="button"
                onClick={() => setShowKeypad(!showKeypad)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: '#059669',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  padding: '4px',
                  transition: 'transform 0.2s ease'
                }}
                title={showKeypad ? "Close keyboard" : "Open keyboard"}
              >
                {showKeypad ? <ChevronDown size={22} /> : <ChevronUp size={22} />}
              </button>

              {/* Functional Microphone Button Hook */}
              <button
                type="button"
                onClick={handleMicClick}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: isListening ? '#dc2626' : '#64748b',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  transition: 'color 0.2s ease',
                  padding: '4px'
                }}
                title={isListening ? "Stop listening" : "Type with your voice"}
              >
                {isListening ? <MicOff size={20} style={{ animation: 'pulse 1s infinite' }} /> : <Mic size={20} />}
              </button>

              <button type="submit" className="circle-submit-arrow">
                <Send size={16} color="#ffffff" />
              </button>
            </div>
          </form>
        </div>

        {/* Custom Touch Screen Keypad Panel */}
        {showKeypad && (
          <div className="massive-keypad-overlay">
            <div className="keypad-status-row">
              <span>Touch Interface Enabled</span>
              <button type="button" onClick={() => setShowKeypad(false)} className="dismiss-pad-btn">Hide Keypad</button>
            </div>
            <div className="kb-grid-layout">
              {['Q','W','E','R','T','Y','U','I','O','P','⌫','A','S','D','F','G','H','J','K','L','Enter','Z','X','C','V','B','N','M',',','.','Space'].map(k => (
                <button 
                  key={k} 
                  type="button" 
                  onClick={() => handleKeyClick(k)} 
                  className={`kb-btn ${k === 'Enter' ? 'span-two-enter' : ''} ${k === 'Space' ? 'span-three-space' : ''}`}
                >
                  {k}
                </button>
              ))}
            </div>
          </div>
        )}
      </footer>
    </div>
  );
};

export default Mainbot;