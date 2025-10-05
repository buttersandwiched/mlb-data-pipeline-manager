const express = require('express');
const router = express.Router();
const playerController = require("../controllers/player");

router.get('/', playerController.getPlayer)
router.get('/:playerId', playerController.getPlayer)
router.delete('/:playerId', playerController.removePlayer)

module.exports = router;