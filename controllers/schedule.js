const {Schedule} = require("../models/raw/schedule");

const getSchedule = async (req, res) => {
    const date = req.params.date
    console.log('getting raw schedule data')
    try {
        if (date) {
            schedule = await Schedule.findByPk(date)
        } else {
            schedule = await Schedule.findAll()
            schedule.forEach(schedule => {
                schedule.games = JSON.stringify(schedule.games)
            })
        }
        res.render('schedule', { scheduleData: schedule } )
    } catch (err) {
        console.error(err);
        res.status(500).json({error: "Failed to connect to Postgres"});
    }
};


module.exports = {getSchedule};