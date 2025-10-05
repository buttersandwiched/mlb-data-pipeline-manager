const express = require('express');
const router = express.Router();
const playController = require("../controllers/play");

router.get('/', playController.getPlays)
router.get('/:playId', playController.getPlays)
router.delete('/:playId', playController.removePlays)

module.exports = router;