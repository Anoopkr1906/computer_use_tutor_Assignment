const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Event title is required'],
    trim: true,
    maxlength: [100, 'Title cannot be more than 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot be more than 500 characters'],
    default: ''
  },
  date: {
    type: Date,
    required: [true, 'Event date is required']
  },
  duration: {
    type: Number,
    required: [true, 'Event duration is required'],
    min: [15, 'Duration must be at least 15 minutes'],
    max: [480, 'Duration cannot exceed 8 hours (480 minutes)'],
    default: 60
  },
  color: {
    type: String,
    required: [true, 'Event color is required'],
    default: '#4285f4',
    validate: {
      validator: function(v) {
        return /^#([A-Fa-f0-9]{6}|[A-Fa-f0-9]{3})$/.test(v);
      },
      message: 'Color must be a valid hex color code'
    }
  },
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: [true, 'Event must belong to a user']
  }
}, {
  timestamps: true
});

// Index for faster date-based queries
eventSchema.index({ date: 1 });

// Virtual for formatted date (without time)
eventSchema.virtual('dateOnly').get(function() {
  return this.date.toISOString().split('T')[0];
});

// Ensure virtual fields are serialized
eventSchema.set('toJSON', { virtuals: true });

module.exports = mongoose.model('Event', eventSchema);
