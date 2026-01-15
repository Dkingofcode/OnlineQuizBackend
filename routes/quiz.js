// routes/quiz.routes.js
const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');
const controller = require('../controllers/quiz.controller');

router.post('/', auth, role('ADMIN'), controller.createQuiz);
router.post('/:quizId/question', auth, role('ADMIN'), controller.addQuestion);
router.get('/', auth, controller.getQuizzes);
router.get('/:quizId', auth, controller.getQuiz);

module.exports = router;
