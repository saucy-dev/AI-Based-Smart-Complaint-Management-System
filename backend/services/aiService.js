/**
 * AI Service - OpenRouter Integration
 * Handles AI analysis of complaints using free-tier LLM models
 * Includes timeout handling, retry with delay, fallback responses, and error recovery
 */
const axios = require('axios');
const { OPENROUTER_API_KEY } = require('../config/env');

// 100% FREE models only — no charges ever (`:free` suffix guarantees $0)
const MODELS = [
  'deepseek/deepseek-v4-flash:free',
  'openai/gpt-oss-20b:free',
  'google/gemma-4-31b-it:free',
  'nvidia/nemotron-nano-9b-v2:free',
];

/** Small delay helper to avoid rate limits */
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * Generate a structured AI analysis for a complaint
 * @param {Object} complaint - { title, description, category, location }
 * @returns {Object} - { priority, department, summary, autoResponse, urgencyScore }
 */
const analyzeComplaint = async ({ title, description, category, location }) => {
  const prompt = `You are an AI assistant for a government complaint management system. Analyze the following citizen complaint and provide a structured JSON response.

Complaint Title: ${title}
Complaint Description: ${description}
Category: ${category}
Location: ${location}

You MUST respond with ONLY a valid JSON object (no markdown, no explanation, no code fences) containing exactly these fields:
- "priority": one of "Low", "Medium", "High", "Critical"
- "department": the recommended government department to handle this complaint
- "summary": a concise 1-2 sentence summary of the complaint
- "autoResponse": a professional acknowledgement message to send to the citizen
- "urgencyScore": a number from 1 to 10 indicating urgency level

JSON Response:`;

  // Try each model until one succeeds
  for (let i = 0; i < MODELS.length; i++) {
    const model = MODELS[i];
    try {
      // Add a small delay between retries to avoid rate limits
      if (i > 0) await delay(1500);

      console.log(`🤖 Trying AI model: ${model}...`);

      const response = await axios.post(
        'https://openrouter.ai/api/v1/chat/completions',
        {
          model,
          messages: [{ role: 'user', content: prompt }],
          max_tokens: 300,
          temperature: 0.3,
        },
        {
          headers: {
            Authorization: `Bearer ${OPENROUTER_API_KEY}`,
            'Content-Type': 'application/json',
            'HTTP-Referer': 'http://localhost:5000',
            'X-Title': 'Smart Complaint Management',
          },
          timeout: 30000, // 30 second timeout (free models can be slow)
        }
      );

      const content = response.data.choices?.[0]?.message?.content;
      if (!content) {
        console.warn(`⚠️ Model ${model} returned empty content, trying next...`);
        continue;
      }

      console.log(`✅ AI model ${model} responded successfully!`);

      // Parse JSON from response (handle possible markdown fences)
      const jsonStr = content.replace(/```json?\n?/g, '').replace(/```/g, '').trim();
      const result = JSON.parse(jsonStr);

      // Validate and sanitize the result
      return {
        priority: ['Low', 'Medium', 'High', 'Critical'].includes(result.priority)
          ? result.priority
          : 'Medium',
        department: result.department || getDepartmentFallback(category),
        summary: result.summary || `${category} complaint at ${location}`,
        autoResponse:
          result.autoResponse ||
          'Your complaint has been registered and is being reviewed by the appropriate department.',
        urgencyScore: Math.min(10, Math.max(1, parseInt(result.urgencyScore) || 5)),
      };
    } catch (error) {
      const status = error.response?.status;
      const msg = error.response?.data?.error?.message || error.message;
      console.error(`❌ AI model ${model} failed (${status || 'timeout'}): ${msg}`);

      // If rate limited (429), wait longer before trying next model
      if (status === 429) {
        console.log('⏳ Rate limited. Waiting 3 seconds before next attempt...');
        await delay(3000);
      }
      continue;
    }
  }

  // All models failed — return fallback response
  console.warn('⚠️ All AI models failed. Using fallback response.');
  return getFallbackAnalysis(title, description, category, location);
};

/**
 * Fallback department mapping when AI is unavailable
 */
const getDepartmentFallback = (category) => {
  const deptMap = {
    'Water Supply': 'Water & Sewage Department',
    Electricity: 'Power & Energy Department',
    Garbage: 'Sanitation & Waste Management',
    Roads: 'Public Works Department',
    Internet: 'Telecommunications Department',
    'Public Safety': 'Law Enforcement & Safety Department',
    Other: 'General Administration',
  };
  return deptMap[category] || 'General Administration';
};

/**
 * Fallback analysis when all AI models fail
 */
const getFallbackAnalysis = (title, description, category, location) => {
  // Simple keyword-based priority detection
  const text = `${title} ${description}`.toLowerCase();
  const criticalWords = ['emergency', 'danger', 'fire', 'flood', 'collapse', 'explosion', 'death'];
  const highWords = ['urgent', 'leak', 'broken', 'accident', 'injury', 'severe', 'critical'];

  let priority = 'Medium';
  let urgencyScore = 5;

  if (criticalWords.some((w) => text.includes(w))) {
    priority = 'Critical';
    urgencyScore = 9;
  } else if (highWords.some((w) => text.includes(w))) {
    priority = 'High';
    urgencyScore = 7;
  }

  return {
    priority,
    department: getDepartmentFallback(category),
    summary: `${category} issue reported at ${location}: ${title}`,
    autoResponse: `Your complaint regarding "${title}" has been registered successfully. It has been forwarded to the ${getDepartmentFallback(category)} for review. You will be notified once action is taken.`,
    urgencyScore,
  };
};

module.exports = { analyzeComplaint };
