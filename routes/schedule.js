const express = require('express');
const router = express.Router();
const scheduleController = require("../controllers/schedule");

router.get('/', scheduleController.getSchedule)
router.get('/:scheduleId', scheduleController.getSchedule)

module.exports = router;