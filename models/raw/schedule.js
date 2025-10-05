const {Model, DataTypes} = require('sequelize');
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('sports_analytics', 'postgres', 'postgres', {
    host: 'localhost',
    port: 5432,
    dialect: 'postgres'
});


class Schedule extends Model {
}

Schedule.init(
    {
        // Model attributes are defined here
        date: {
            primaryKey: true,
            type: DataTypes.DATE,
        },
        totalItems: {
            type: DataTypes.INTEGER
        },
        totalEvents: {
            type: DataTypes.INTEGER
        },
        totalGames: {
            type: DataTypes.INTEGER
        },
        totalGamesInProgress: {
            type: DataTypes.INTEGER
        },
        games: {
            type: DataTypes.JSON
        }
    },
    {
        // Other model options go here
        sequelize:sequelize, // We need to pass the connection instance
        modelName: 'Schedule', // We need to choose the model name
        schema: 'baseball_raw',
        tableName: 'schedule',
        timestamps: false,
    }
)

exports.Schedule = Schedule;

// the defined model is the class itself
//console.log(Team === sequelize.models.Team); // true
