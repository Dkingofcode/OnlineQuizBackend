const { generateQuestions } = require('../ai/questionGenerator');
const Question = require('../models/Question');

exports.generateQuizQuestions = async (req, res) => {
  const { topic, difficulty, count, quizId } = req.body;

  const aiQuestions = await generateQuestions({
    topic,
    difficulty,
    count
  });

  const savedQuestions = await Promise.all(
    aiQuestions.map(q =>
      Question.create({
        quizId,
        text: q.question,
        options: q.options,
        correctAnswer: q.correctIndex
      })
    )
  );

  res.status(201).json({
    message: 'AI questions generated successfully',
    questions: savedQuestions
  });
};
