const {Game} = require("../models/raw/game");

const getGame = async (req, res) => {
    const gameId = req.params.gamePk
    console.log('getting raw game data')
    try {
        if (gameId) {
            games = await Game.findByPk(gameId)
        } else {
            games = await Game.findAll()
            games.forEach(game => {
                game.venue = JSON.stringify(game.venue, null, 3)
                game.weather = JSON.stringify(game.weather, null, 3)
                game.schedule = JSON.stringify(game.schedule, null, 3)
                game.gameInfo = JSON.stringify(game.gameInfo, null, 3)
                game.teams = JSON.stringify(game.teams, null, 3)
            })
        }
        res.render('game', { gameData: games } )
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Failed to connect to Postgres"});
    }
};

const removeGame = async (req, res) => {
    const gameId = req.params.gamePk
    console.log('getting raw game data')
    try {
        if (gameId) {
            const game = await Game.findByPk(gameId)
            if (!game) {
                return res.status(404).json({error: "Game not found"});
            }
            const numGamesDeleted = await game.destroy();
            if (numGamesDeleted === 1) {
                res.status(200).send('Deleted')
            }
        }
        else {
                console.log('not found player data')
        }

    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Failed to connect to Postgres"});
    }
};

module.exports = {getGame, removeGame};