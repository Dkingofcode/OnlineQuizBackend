// models/Attempt.js
const mongoose = require('mongoose');

module.exports = mongoose.model('Attempt', new mongoose.Schema({
  userId: mongoose.Schema.Types.ObjectId,
  quizId: mongoose.Schema.Types.ObjectId,
  score: Number,
  answers: [Number]
}, { timestamps: true }));
