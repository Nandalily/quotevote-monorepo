import mongoose from 'mongoose';

const schema = mongoose.Schema({
  targetId: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
  },
  targetType: {
    type: String,
    enum: ['post', 'comment'],
    required: true,
  },
  // 1 = upvote, -1 = downvote
  value: {
    type: Number,
    enum: [1, -1],
    required: true,
  },
  sessionId: {
    type: String,
    required: true,
  },
  ipHash: {
    type: String,
    required: false,
  },
  created: {
    type: Date,
    default: Date.now,
  },
});

// Prevent the same session from voting twice on the same target
schema.index({ targetId: 1, sessionId: 1 }, { unique: true });

export default mongoose.model('AnonymousVotes', schema);