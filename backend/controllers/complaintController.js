/**
 * Complaint Controller
 * Handles CRUD operations, search, filter, and pagination for complaints
 */
const Complaint = require('../models/Complaint');
const ApiResponse = require('../utils/apiResponse');
const asyncHandler = require('../utils/asyncHandler');
const { analyzeComplaint } = require('../services/aiService');

/**
 * @desc    Create a new complaint (with automatic AI analysis)
 * @route   POST /api/complaints
 * @access  Private
 */
const createComplaint = asyncHandler(async (req, res) => {
  const { name, email, title, description, category, location } = req.body;

  // Run AI analysis on the complaint
  let aiResult = {};
  try {
    aiResult = await analyzeComplaint({ title, description, category, location });
  } catch (err) {
    console.error('AI analysis failed during complaint creation:', err.message);
  }

  const complaint = await Complaint.create({
    name,
    email,
    title,
    description,
    category,
    location,
    priority: aiResult.priority || 'Medium',
    department: aiResult.department || '',
    aiSummary: aiResult.summary || '',
    autoResponse: aiResult.autoResponse || '',
    urgencyScore: aiResult.urgencyScore || 5,
    user: req.user ? req.user._id : undefined,
  });

  return ApiResponse.created(res, complaint, 'Complaint registered successfully');
});

/**
 * @desc    Get all complaints (with pagination and sorting)
 * @route   GET /api/complaints
 * @access  Private
 */
const getComplaints = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 10;
  const skip = (page - 1) * limit;
  const sortBy = req.query.sortBy || '-createdAt';

  // Build filter object
  const filter = {};
  if (req.query.status) filter.status = req.query.status;
  if (req.query.priority) filter.priority = req.query.priority;
  if (req.query.category) filter.category = req.query.category;

  const [complaints, total] = await Promise.all([
    Complaint.find(filter).sort(sortBy).skip(skip).limit(limit).populate('user', 'name email'),
    Complaint.countDocuments(filter),
  ]);

  return ApiResponse.paginated(res, complaints, {
    page,
    limit,
    total,
    pages: Math.ceil(total / limit),
  });
});

/**
 * @desc    Get single complaint by ID
 * @route   GET /api/complaints/:id
 * @access  Private
 */
const getComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id).populate('user', 'name email');
  if (!complaint) {
    return ApiResponse.error(res, 'Complaint not found', 404);
  }
  return ApiResponse.success(res, complaint);
});

/**
 * @desc    Update complaint (status, priority, etc.)
 * @route   PUT /api/complaints/:id
 * @access  Private
 */
const updateComplaint = asyncHandler(async (req, res) => {
  let complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    return ApiResponse.error(res, 'Complaint not found', 404);
  }

  // Allow update of specific fields only
  const allowedUpdates = ['status', 'priority', 'department'];
  const updates = {};
  allowedUpdates.forEach((field) => {
    if (req.body[field] !== undefined) updates[field] = req.body[field];
  });

  complaint = await Complaint.findByIdAndUpdate(req.params.id, updates, {
    new: true,
    runValidators: true,
  });

  return ApiResponse.success(res, complaint, 'Complaint updated successfully');
});

/**
 * @desc    Delete complaint
 * @route   DELETE /api/complaints/:id
 * @access  Private (Admin)
 */
const deleteComplaint = asyncHandler(async (req, res) => {
  const complaint = await Complaint.findById(req.params.id);
  if (!complaint) {
    return ApiResponse.error(res, 'Complaint not found', 404);
  }
  await complaint.deleteOne();
  return ApiResponse.success(res, null, 'Complaint deleted successfully');
});

/**
 * @desc    Search complaints by location
 * @route   GET /api/complaints/search?location=xyz
 * @access  Private
 */
const searchByLocation = asyncHandler(async (req, res) => {
  const { location } = req.query;
  if (!location) {
    return ApiResponse.error(res, 'Location query parameter is required', 400);
  }

  const complaints = await Complaint.find({
    location: { $regex: location, $options: 'i' },
  }).sort('-createdAt');

  return ApiResponse.success(res, complaints, `Found ${complaints.length} complaints`);
});

/**
 * @desc    Filter complaints by category and/or priority
 * @route   GET /api/complaints/filter?category=Water&priority=High
 * @access  Private
 */
const filterComplaints = asyncHandler(async (req, res) => {
  const filter = {};
  if (req.query.category) filter.category = req.query.category;
  if (req.query.priority) filter.priority = req.query.priority;
  if (req.query.status) filter.status = req.query.status;

  const complaints = await Complaint.find(filter).sort('-createdAt');
  return ApiResponse.success(res, complaints, `Found ${complaints.length} complaints`);
});

/**
 * @desc    Get complaint statistics for dashboard
 * @route   GET /api/complaints/stats
 * @access  Private
 */
const getStats = asyncHandler(async (req, res) => {
  const [total, statusStats, categoryStats, priorityStats] = await Promise.all([
    Complaint.countDocuments(),
    Complaint.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: '$category', count: { $sum: 1 } } }]),
    Complaint.aggregate([{ $group: { _id: '$priority', count: { $sum: 1 } } }]),
  ]);

  return ApiResponse.success(res, {
    total,
    byStatus: statusStats,
    byCategory: categoryStats,
    byPriority: priorityStats,
  });
});

module.exports = {
  createComplaint,
  getComplaints,
  getComplaint,
  updateComplaint,
  deleteComplaint,
  searchByLocation,
  filterComplaints,
  getStats,
};
