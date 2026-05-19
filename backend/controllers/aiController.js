/**
 * AI Controller
 * Standalone AI analysis endpoint for complaints
 */
const { analyzeComplaint } = require('../services/aiService');
const ApiResponse = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');

/**
 * @desc    Analyze a complaint using AI
 * @route   POST /api/ai/analyze
 * @access  Private
 */
const analyze = asyncHandler(async (req, res) => {
  const { title, description, category, location } = req.body;

  if (!title || !description || !category || !location) {
    return ApiResponse.error(res, 'Title, description, category, and location are required', 400);
  }

  const result = await analyzeComplaint({ title, description, category, location });
  return ApiResponse.success(res, result, 'AI analysis completed');
});

module.exports = { analyze };
