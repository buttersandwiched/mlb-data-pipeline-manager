const {Model, DataTypes} = require('sequelize');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sports_analytics', 'postgres', 'postgres', {
    host: 'localhost',
    port: 5432,
    dialect: 'postgres'
});


class Play extends Model {
}

Play.init(
    {
        // Model attributes are defined here
        gamePk: {
            primaryKey: true,
            type: DataTypes.INTEGER,
        },
        plays: {
            type: DataTypes.JSON
        },
        _createdAt: {
            type: DataTypes.DATE
        }
    },
    {
        // Other model options go here
        sequelize:sequelize, // We need to pass the connection instance
        modelName: 'Play', // We need to choose the model name
        schema: 'baseball_raw',
        tableName: 'play',
        timestamps: false,
    }
)

exports.Play = Play;

// the defined model is the class itself
//console.log(Team === sequelize.models.Team); // true
