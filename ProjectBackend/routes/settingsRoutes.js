const express = require('express');
const settingsController = require('../controller/settingsController');
const authMiddleware = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', authMiddleware, settingsController.getSettings);
router.put('/password', authMiddleware, settingsController.changePassword);
router.put('/email', authMiddleware, settingsController.updateEmail);
router.put('/', authMiddleware, settingsController.updateSettings);

module.exports = router;
