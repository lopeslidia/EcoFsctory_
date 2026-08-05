const dashboardModel = require("../models/dashboardModel");

exports.getDashboard = (req, res) => {

    dashboardModel.getDashboard((err, result) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(result[0]);

    });

};