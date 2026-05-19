/**
 * Complaint Routes
 * CRUD operations, search, filter, and statistics for complaints
 */
const express = require('express');
const router = express.Router();
const {
  createComplaint,
  getComplaints,
  getComplaint,
  updateComplaint,
  deleteComplaint,
  searchByLocation,
  filterComplaints,
  getStats,
} = require('../controllers/complaintController');
const { createComplaintValidator, updateComplaintValidator } = require('../validators/complaintValidator');
const validate = require('../middleware/validate');
const { protect, authorize } = require('../middleware/auth');

// All complaint routes are protected
router.use(protect);

// Special routes (must be BEFORE /:id to avoid conflicts)
router.get('/search', searchByLocation);
router.get('/filter', filterComplaints);
router.get('/stats', getStats);

// Standard CRUD routes
router.route('/')
  .get(getComplaints)
  .post(createComplaintValidator, validate, createComplaint);

router.route('/:id')
  .get(getComplaint)
  .put(updateComplaintValidator, validate, updateComplaint)
  .delete(deleteComplaint);

module.exports = router;
