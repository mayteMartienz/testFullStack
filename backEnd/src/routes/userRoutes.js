const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.post('/process-user', userController.processUser);

module.exports = router;