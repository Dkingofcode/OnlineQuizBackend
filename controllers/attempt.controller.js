// controllers/attempt.controller.js
const Attempt = require('../models/Attempt');
const Question = require('../models/Question');

exports.submitAttempt = async (req, res) => {
  const questions = await Question.find({ quizId: req.params.quizId });
  let score = 0;

  questions.forEach((q, i) => {
    if (q.correctAnswer === req.body.answers[i]) score++;
  });

  const attempt = await Attempt.create({
    userId: req.user.id,
    quizId: req.params.quizId,
    answers: req.body.answers,
    score
  });

  res.json({ score, attempt });
};

exports.getMyAttempts = async (req, res) => {
  res.json(await Attempt.find({ userId: req.user.id }));
};
