const validator = require('validator');
const AllocationsDAO = require("../data/allocations-dao").AllocationsDAO;
const {
    environmentalScripts
} = require("../../config/config");

function AllocationsHandler(db) {
    "use strict";

    const allocationsDAO = new AllocationsDAO(db);

    this.displayAllocations = (req, res, next) => {
        /*
        // Fix for A4 Insecure DOR -  take user id from session instead of from URL param
        const { userId } = req.session;
        */
        const {
            userId
        } = req.params;
        const {
            threshold
        } = req.query;
        // Sanitize inputs to prevent XSS
        const sanitizedUserId = validator.escape(userId.toString());
        const sanitizedThreshold = threshold ? validator.escape(threshold.toString()) : threshold;

        allocationsDAO.getByUserIdAndThreshold(userId, threshold, (err, allocations) => {
            if (err) return next(err);
            return res.render("allocations", {
                userId: sanitizedUserId,
                allocations,
                environmentalScripts
            });
        });
    };
}

module.exports = AllocationsHandler;
