const {Play} = require("../models/raw/play");

const getPlays = async (req, res) => {
    const gameId = req.params.gamePk
    console.log('getting raw play data')
    try {
        if (gameId) {
            games = await Play.findByPk(gameId)
        } else {
            games = await Play.findAll()
            games.forEach(game => {
                game.plays = JSON.stringify(game.plays, null, 3)
            })
        }
        res.render('play', { playData: games } )
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Failed to connect to Postgres"});
    }
};

const removePlays = async (req, res) => {
    const gameId = req.params.gamePk
    console.log('getting raw game data')
    try {
        if (gameId) {
            const game = await Play.findByPk(gameId)
            if (!game) {
                return res.status(404).json({error: "Game not found"});
            }
            const numPlaysDeleted = await game.destroy();
            if (numPlaysDeleted === 1) {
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

module.exports = {getPlays, removePlays};