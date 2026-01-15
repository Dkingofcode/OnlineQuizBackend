// routes/attempt.routes.js
const router = require('express').Router();
const auth = require('../middleware/auth.middleware');
const controller = require('../controllers/attempt.controller');

router.post('/:quizId', auth, controller.submitAttempt);
router.get('/my-attempts', auth, controller.getMyAttempts);

module.exports = router;
