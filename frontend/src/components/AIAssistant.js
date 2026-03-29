import React, { useState, useRef, useEffect } from 'react';
import axios from 'axios';

const AIAssistant = ({ currentAqi, pollutionSource, user }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef(null);

  // Set dynamic initial message based on AQI context
  useEffect(() => {
    if (messages.length === 0 && currentAqi !== null) {
      const aqiLevel = currentAqi <= 50 ? 'Good' : currentAqi <= 100 ? 'Moderate' : 'Unhealthy';
      const welcomeText = (user?.role === 'admin' || user?.role === 'officer')
        ? `Hello! I'm your AirIntel Governance Advisor. The current AQI is ${Math.round(currentAqi)} (${aqiLevel}). How can I assist you with structured policy recommendations or pollution insights today?`
        : `Hello! I'm your AirIntel-X AI Assistant. The current AQI is ${Math.round(currentAqi)} (${aqiLevel}). How can I help you with localized health advice today?`;
      
      setMessages([
        { sender: 'ai', text: welcomeText }
      ]);
    }
  }, [currentAqi, messages.length]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const handleSend = async (e) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userMessage = input.trim();
    setMessages((prev) => [...prev, { sender: 'user', text: userMessage }]);
    setInput('');
    setIsLoading(true);

    try {
      const token = localStorage.getItem('airintel_token') || '';
      
      // Build history for backend (limit to last 4 for efficiency)
      const chatHistory = messages.slice(-4).map(m => ({
        role: m.sender === 'user' ? 'user' : 'assistant',
        content: m.text
      }));

      const response = await axios.post('http://127.0.0.1:5000/api/chat', {
        message: userMessage,
        aqi: currentAqi,
        source: pollutionSource,
        history: chatHistory
      }, {
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      const fullReply = response.data.reply || 'Analysis complete. Recommendation generated.';
      
      // Parse suggestions if present
      let finalReply = fullReply;
      let suggestions = [];
      
      if (fullReply.includes('[SUGGESTIONS]')) {
        const parts = fullReply.split('[SUGGESTIONS]');
        finalReply = parts[0].trim();
        suggestions = parts[1]
          .split('\n')
          .map(s => s.replace(/^- /, '').trim())
          .filter(s => s.length > 0);
      }

      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: finalReply, suggestions: suggestions }
      ]);
    } catch (error) {
      console.error('Error fetching AI reply:', error);
      const errorMsg = error.response?.data?.details 
        ? `Configuration Error: ${error.response.data.details}. Please ensure Ollama is running and Llama 3 is pulled (\`ollama run llama3\`).`
        : 'I am currently unable to connect to the backend logic engine. Please ensure that both the backend and Ollama are active.';
      setMessages((prev) => [
        ...prev,
        { sender: 'ai', text: errorMsg }
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickAction = (actionText) => {
    setInput(actionText);
    // Submit almost immediately
    setTimeout(() => {
      handleSend({ preventDefault: () => {} });
    }, 100);
  };

  const isGovernanceUser = user?.role === 'admin' || user?.role === 'officer';

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '30px',
          right: '30px',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          backgroundColor: isGovernanceUser ? '#6366f1' : '#818cf8',
          color: '#fff',
          border: 'none',
          boxShadow: `0 4px 12px ${isGovernanceUser ? 'rgba(99, 102, 241, 0.4)' : 'rgba(129, 140, 248, 0.4)'}`,
          fontSize: '24px',
          cursor: 'pointer',
          zIndex: 1000,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          transition: 'transform 0.2s',
          transform: isOpen ? 'scale(0.9)' : 'scale(1)'
        }}
      >
        {isOpen ? '✕' : (isGovernanceUser ? '🛡️' : '🤖')}
      </button>

      {/* Chat Window */}
      {isOpen && (
        <div style={{
          position: 'fixed',
          bottom: '100px',
          right: '30px',
          width: '400px',
          height: '550px',
          backgroundColor: 'var(--color-surface)',
          borderRadius: '16px',
          boxShadow: '0 8px 30px rgba(0,0,0,0.3)',
          border: '1px solid var(--color-border)',
          display: 'flex',
          flexDirection: 'column',
          zIndex: 1000,
          overflow: 'hidden'
        }}>
          {/* Header */}
          <div style={{
            padding: '16px',
            backgroundColor: isGovernanceUser ? '#4f46e5' : '#818cf8',
            color: '#fff',
            fontWeight: 'bold',
            display: 'flex',
            alignItems: 'center',
            gap: '12px'
          }}>
            <span style={{ fontSize: '1.4rem' }}>{isGovernanceUser ? '🛡️' : '🤖'}</span>
            <div>
              <div style={{ fontSize: '1rem', lineHeight: 1.2 }}>
                {isGovernanceUser ? 'AirIntel Governance Advisor' : 'AirIntel AI Assistant'}
              </div>
              <div style={{ fontSize: '0.7rem', opacity: 0.8 }}>
                {isGovernanceUser ? 'Real-time Policy Intelligence Engine' : 'Powered by Llama 3'}
              </div>
            </div>
            {isGovernanceUser && (
              <span style={{
                marginLeft: 'auto',
                fontSize: '0.65rem',
                backgroundColor: 'rgba(255,255,255,0.2)',
                padding: '2px 8px',
                borderRadius: '4px',
                textTransform: 'uppercase'
              }}>
                Auth Mode
              </span>
            )}
          </div>

          {/* Quick Actions (Governance Only) */}
          {isGovernanceUser && messages.length <= 1 && (
            <div style={{
              padding: '12px',
              backgroundColor: 'rgba(99, 102, 241, 0.05)',
              display: 'flex',
              flexDirection: 'column',
              gap: '8px',
              borderBottom: '1px solid var(--color-border)'
            }}>
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#6366f1', marginBottom: 2 }}>
                POLICY QUICK-ACTIONS:
              </div>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
                {[
                  'Generate Strategic Briefing',
                  'Targeted Policy Analysis',
                  'Draft Health Mandates'
                ].map((action, i) => (
                  <button
                    key={i}
                    onClick={() => handleQuickAction(action)}
                    style={{
                      padding: '4px 10px',
                      borderRadius: '6px',
                      fontSize: '0.75rem',
                      background: 'white',
                      border: '1px solid #6366f1',
                      color: '#6366f1',
                      cursor: 'pointer',
                      fontWeight: 600,
                      transition: 'all 0.2s'
                    }}
                    onMouseOver={(e) => { e.target.style.background = '#6366f1'; e.target.style.color = 'white'; }}
                    onMouseOut={(e) => { e.target.style.background = 'white'; e.target.style.color = '#6366f1'; }}
                  >
                    {action}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Messages Area */}
          <div style={{
            flex: 1,
            padding: '16px',
            overflowY: 'auto',
            display: 'flex',
            flexDirection: 'column',
            gap: '12px'
          }}>
            {messages.map((msg, index) => (
              <React.Fragment key={index}>
                <div style={{
                  alignSelf: msg.sender === 'user' ? 'flex-end' : 'flex-start',
                  backgroundColor: msg.sender === 'user' ? '#818cf8' : 'var(--color-bg)',
                  color: msg.sender === 'user' ? '#fff' : 'var(--color-text)',
                  padding: '10px 14px',
                  borderRadius: '12px',
                  borderBottomRightRadius: msg.sender === 'user' ? '0px' : '12px',
                  borderBottomLeftRadius: msg.sender === 'ai' ? '0px' : '12px',
                  maxWidth: '90%',
                  fontSize: '0.88rem',
                  lineHeight: 1.5,
                  boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
                  whiteSpace: 'pre-wrap', // Preserve formatting for structured policy advice
                  border: msg.sender === 'ai' && isGovernanceUser ? '1px solid rgba(99, 102, 241, 0.1)' : 'none'
                }}>
                  {msg.text}
                </div>
                
                {/* Dynamic Suggestions for AI messages */}
                {msg.sender === 'ai' && msg.suggestions && msg.suggestions.length > 0 && index === messages.length - 1 && (
                  <div style={{
                    display: 'flex',
                    flexWrap: 'wrap',
                    gap: '6px',
                    marginTop: '4px',
                    alignSelf: 'flex-start',
                    maxWidth: '100%'
                  }}>
                    {msg.suggestions.map((sug, i) => (
                      <button
                        key={i}
                        onClick={() => handleQuickAction(sug)}
                        style={{
                          padding: '6px 12px',
                          borderRadius: '16px',
                          border: '1px solid #6366f1',
                          background: 'rgba(99, 102, 241, 0.05)',
                          color: '#6366f1',
                          fontSize: '0.72rem',
                          fontWeight: 600,
                          cursor: 'pointer',
                          transition: 'all 0.2s'
                        }}
                        onMouseOver={(e) => { e.target.style.background = '#6366f1'; e.target.style.color = 'white'; }}
                        onMouseOut={(e) => { e.target.style.background = 'rgba(99, 102, 241, 0.05)'; e.target.style.color = '#6366f1'; }}
                      >
                        {sug}
                      </button>
                    ))}
                  </div>
                )}
              </React.Fragment>
            ))}
            {isLoading && (
              <div style={{
                alignSelf: 'flex-start',
                backgroundColor: 'var(--color-bg)',
                padding: '10px 14px',
                borderRadius: '12px',
                borderBottomLeftRadius: '0px',
                fontSize: '0.9rem',
                border: '1px solid rgba(99, 102, 241, 0.1)'
              }}>
                <span style={{ color: '#6366f1', fontWeight: 600, fontSize: '0.75rem' }}>AI</span> Analyzing strategic data...
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <form onSubmit={handleSend} style={{
            display: 'flex',
            padding: '16px',
            borderTop: '1px solid var(--color-border)',
            gap: '8px',
            backgroundColor: 'var(--color-bg)'
          }}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={isGovernanceUser ? "Ask for policy recommendations..." : "Ask about AQI, health..."}
              disabled={isLoading}
              style={{
                flex: 1,
                padding: '12px 16px',
                borderRadius: '24px',
                border: '1px solid var(--color-border)',
                backgroundColor: 'var(--color-surface)',
                color: 'var(--color-text)',
                outline: 'none',
                fontSize: '0.9rem'
              }}
            />
            <button
              type="submit"
              disabled={isLoading || !input.trim()}
              style={{
                backgroundColor: isGovernanceUser ? '#4f46e5' : '#818cf8',
                color: '#fff',
                border: 'none',
                borderRadius: '50%',
                width: '44px',
                height: '44px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                cursor: (isLoading || !input.trim()) ? 'not-allowed' : 'pointer',
                opacity: (isLoading || !input.trim()) ? 0.6 : 1,
                boxShadow: '0 2px 6px rgba(0,0,0,0.1)'
              }}
            >
              ➤
            </button>
          </form>
        </div>
      )}
    </>
  );
};

export default AIAssistant;
