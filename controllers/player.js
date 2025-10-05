const {Player} = require("../models/raw/player");

const getPlayer = async (req, res) => {
    const playerId = req.params.playerId
    const teamId = req.query['teamId']
    let players = null;
    console.log('getting raw player data')
    try {
        if (playerId) {
            players = await Player.findByPk(playerId)
        } else if (teamId) {
             players = await Player.findAll({
                where: {teamId: teamId}
            })
        } else {
            players = await Player.findAll()
            players.forEach(player => {
                player.batSide = JSON.stringify(player.batSide)
                player.primaryPosition = JSON.stringify(player.primaryPosition)
                player.pitchHand = JSON.stringify(player.pitchHand)
            })
        }
        res.render('player', { playerData: players } )
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Failed to connect to Postgres"});
    }
};

const removePlayer = async (req, res) => {
    const playerId = req.params.playerId
    console.log('getting raw player data')
    try {
        if (playerId) {
            const player = await Player.findByPk(playerId)
            if (!player) {
                return res.status(404).json({error: "Player not found"});
            }
            const numPlayersDeleted = await player.destroy();
            if (numPlayersDeleted === 1) {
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

module.exports = {getPlayer, removePlayer};