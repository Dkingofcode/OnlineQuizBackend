const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const role = require('../middleware/role.middleware');
const { generateQuizQuestions } = require('../controllers/ai.controller');

router.post(
  '/generate-questions',
  auth,
  role('ADMIN'),
  generateQuizQuestions
);

module.exports = router;
