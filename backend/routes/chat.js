const express = require('express');
const router = express.Router();
const axios = require('axios');
const jwt = require('jsonwebtoken');

router.post('/', async (req, res) => {
  try {
    const { message, aqi, source, history } = req.body;
    
    if (!message) {
      return res.status(400).json({ error: 'Message is required' });
    }

    // Determine user role
    let role = 'public';
    const token = req.header('Authorization')?.replace('Bearer ', '');
    if (token) {
      try {
        const verified = jwt.verify(token, process.env.JWT_SECRET || 'secret123');
        if (verified && verified.role) {
          role = verified.role.toLowerCase(); // 'admin', 'user', etc.
        }
      } catch (err) {
        // Continue as public if token is invalid
      }
    }

    // Prepare contextual formatting
    let roleInstructions = "Give clear, short, helpful advice like general AQI advice and health tips.";
    if (role === 'admin' || role === 'administrator' || role === 'officer') {
      roleInstructions = `You are a governance-focused AI assistant diagnosing air quality issues and advising city officials. 
Based on the data, provide structured policy recommendations. Please include:
1. Immediate Interventions (short-term actions based on current AQI)
2. Targeted Policy Recommendations (specifically addressing the main pollution source)
3. Long-term Strategic Planning (infrastructure or zoning recommendations)

At the end of your response, always provide 2 or 3 short follow-up questions for the official, separated by a line and starting with [SUGGESTIONS]. For example:
[SUGGESTIONS]
- What is the budget for immediate interventions?
- Can we see historical data for this ward?

Maintain a highly professional, objective, and data-driven tone.`;
    }

    console.log(`[Chat Assistant] Processing request for role: ${role}`);
    console.log(`[Chat Assistant] AQI: ${aqi}, Source: ${source}`);

    // Build message thread with history
    const messageHistory = history && Array.isArray(history) ? history.slice(-6) : []; // Last 6 messages for context
    const ollamaMessages = [
      { role: 'system', content: `Professional environmental governance advisor. Context: ${roleInstructions}` },
      ...messageHistory,
      { role: 'user', content: `Current Context: AQI ${aqi || 'Unknown'}, Source ${source || 'Unknown'}. User Question: ${message}` }
    ];

    const response = await axios.post('http://127.0.0.1:11434/api/chat', {
      model: 'llama3',
      messages: ollamaMessages,
      stream: false
    });

    const reply = response.data.message?.content || response.data.response || 'No response from model.';
    res.json({ reply });

  } catch (error) {
    console.error('Ollama error:', error?.message);
    res.status(500).json({ error: 'AI Assistant is currently unavailable.', details: error?.message });
  }
});

module.exports = router;
