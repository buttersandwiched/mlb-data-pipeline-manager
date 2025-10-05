const {Model, DataTypes} = require('sequelize');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sports_analytics', 'postgres', 'postgres', {
    host: 'localhost',
    port: 5432,
    dialect: 'postgres'
});


class Game extends Model {
}

Game.init(
    {
        // Model attributes are defined here
        gamePk: {
            primaryKey: true,
            type: DataTypes.INTEGER,
        },
        schedule: {
            type: DataTypes.JSON
        },
        teams: {
            type: DataTypes.JSON,
        },
        venue: {
            type: DataTypes.JSON,
        },
        weather: {
            type: DataTypes.JSON
        },
        gameInfo: {
            type: DataTypes.JSON
        },
        _createdAt: {
            type: DataTypes.DATE
        }
    },
    {
        // Other model options go here
        sequelize:sequelize, // We need to pass the connection instance
        modelName: 'Game', // We need to choose the model name
        schema: 'baseball_raw',
        tableName: 'game',
        timestamps: false,
    }
)

exports.Game = Game;

// the defined model is the class itself
//console.log(Team === sequelize.models.Team); // true
