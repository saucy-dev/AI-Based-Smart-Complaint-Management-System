/**
 * Complaint Validators
 * Input validation rules for complaint endpoints
 */
const { body } = require('express-validator');

const VALID_CATEGORIES = [
  'Water Supply', 'Electricity', 'Garbage', 'Roads', 'Internet', 'Public Safety', 'Other',
];
const VALID_STATUSES = ['Pending', 'In Progress', 'Resolved', 'Rejected'];

const createComplaintValidator = [
  body('name')
    .trim()
    .notEmpty().withMessage('Name is required')
    .isLength({ max: 100 }).withMessage('Name cannot exceed 100 characters'),
  body('email')
    .trim()
    .notEmpty().withMessage('Email is required')
    .isEmail().withMessage('Please provide a valid email'),
  body('title')
    .trim()
    .notEmpty().withMessage('Complaint title is required')
    .isLength({ max: 200 }).withMessage('Title cannot exceed 200 characters'),
  body('description')
    .trim()
    .notEmpty().withMessage('Description is required')
    .isLength({ max: 2000 }).withMessage('Description cannot exceed 2000 characters'),
  body('category')
    .notEmpty().withMessage('Category is required')
    .isIn(VALID_CATEGORIES).withMessage('Invalid category'),
  body('location')
    .trim()
    .notEmpty().withMessage('Location is required')
    .isLength({ max: 200 }).withMessage('Location cannot exceed 200 characters'),
];

const updateComplaintValidator = [
  body('status')
    .optional()
    .isIn(VALID_STATUSES).withMessage('Invalid status value'),
  body('priority')
    .optional()
    .isIn(['Low', 'Medium', 'High', 'Critical']).withMessage('Invalid priority value'),
];

module.exports = { createComplaintValidator, updateComplaintValidator };
