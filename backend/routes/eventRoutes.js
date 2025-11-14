const express = require('express');
const router = express.Router();
const {
  getAllEvents,
  getEventById,
  getEventsByDate,
  createEvent,
  updateEvent,
  deleteEvent
} = require('../controllers/eventController');
const { protect } = require('../middlewares/authMiddleware');

// @route   GET /api/events
// @desc    Get all events for authenticated user
// @access  Private
router.get('/', protect, getAllEvents);

// @route   GET /api/events/:id
// @desc    Get event by ID for authenticated user
// @access  Private
router.get('/:id', protect, getEventById);

// @route   GET /api/events/date/:date
// @desc    Get events for specific date for authenticated user
// @access  Private
router.get('/date/:date', protect, getEventsByDate);

// @route   POST /api/events
// @desc    Create new event for authenticated user
// @access  Private
router.post('/', protect, createEvent);

// @route   PUT /api/events/:id
// @desc    Update event for authenticated user
// @access  Private
router.put('/:id', protect, updateEvent);

// @route   DELETE /api/events/:id
// @desc    Delete event for authenticated user
// @access  Private
router.delete('/:id', protect, deleteEvent);

module.exports = router;
