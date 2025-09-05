const express = require('express');
const fetch = require('node-fetch');
const router = express.Router();

// OpenRouter API key and URL
const OPENROUTER_API_KEY = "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";  // Your OpenRouter API Key
const YOUR_SITE_URL = "http://localhost:5000";  // Replace with your site URL
const YOUR_SITE_NAME = "Medical Appointment Booking System";  // Replace with your site name

// Define the route for asking the chatbot
router.post('/ask', async (req, res) => {
  const { query } = req.body;

  try {
    const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${OPENROUTER_API_KEY}`,
        'HTTP-Referer': YOUR_SITE_URL,
        'X-Title': YOUR_SITE_NAME,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'openai/gpt-4o',  // You can change this to the model you prefer
        messages: [
          {
            role: 'user',
            content: query,  // Use the query received from the frontend
          },
        ],
        max_tokens: 1000, 
      }),
    });

    // Log the raw response from OpenRouter for debugging
    const data = await response.json();
    console.log('OpenRouter Response:', data);  // Log the full response from OpenRouter

    // Check if the response has the expected structure
    if (data.choices && data.choices.length > 0 && data.choices[0].message) {
      res.json({ reply: data.choices[0].message.content });  // Send the reply back to frontend
    } else {
      // If the response doesn't match the expected structure
      console.error("Unexpected response format from OpenRouter:", data);
      res.status(500).json({ error: "Failed to get valid response from OpenRouter." });
    }
  } catch (error) {
    console.error('Error fetching response from OpenRouter:', error);
    res.status(500).json({ error: 'Failed to fetch response from OpenRouter' });
  }
});

module.exports = router;
