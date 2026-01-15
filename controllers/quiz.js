// controllers/quiz.controller.js
const Quiz = require('../models/Quiz');
const Question = require('../models/Question');

exports.createQuiz = async (req, res) => {
  const quiz = await Quiz.create({ ...req.body, createdBy: req.user.id });
  res.status(201).json(quiz);
};

exports.addQuestion = async (req, res) => {
  const question = await Question.create({
    ...req.body,
    quizId: req.params.quizId
  });
  res.status(201).json(question);
};

exports.getQuizzes = async (_, res) => {
  res.json(await Quiz.find());
};

exports.getQuiz = async (req, res) => {
  const quiz = await Quiz.findById(req.params.quizId);
  const questions = await Question.find({ quizId: quiz._id });
  res.json({ quiz, questions });
};
