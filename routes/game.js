const express = require('express');
const router = express.Router();
const gameController = require("../controllers/game");

router.get('/', gameController.getGame)
router.get('/:playerId', gameController.getGame)
router.delete('/:playerId', gameController.removeGame)

module.exports = router;