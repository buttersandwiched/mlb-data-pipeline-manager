const {Model, DataTypes} = require('sequelize');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sports_analytics', 'postgres', 'postgres', {
    host: 'localhost',
    port: 5432,
    dialect: 'postgres'
});


class Player extends Model {
}

Player.init(
    {
        // Model attributes are defined here
        id: {
            primaryKey: true,
            type: DataTypes.INTEGER,
        },
        fullName: {
            type: DataTypes.STRING
        },
        primaryPosition: {
            type: DataTypes.JSON,
        },
        batSide: {
            type: DataTypes.JSON,
        },
        pitchHand: {
            type: DataTypes.JSON,
        },
        primaryNumber: {
            type: DataTypes.INTEGER
        },
        currentAge: {
            type: DataTypes.INTEGER
        },
        mlbDebutDate: {
            type: DataTypes.DATE
        }
    },
    {
        // Other model options go here
        sequelize:sequelize, // We need to pass the connection instance
        modelName: 'Player', // We need to choose the model name
        schema: 'baseball_raw',
        tableName: 'player',
        timestamps: false,
    }
)

exports.Player = Player;

// the defined model is the class itself
//console.log(Team === sequelize.models.Team); // true