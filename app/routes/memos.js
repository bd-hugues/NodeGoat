const MemosDAO = require("../data/memos-dao").MemosDAO;
const escapeHtml = require('escape-html');
const {
    environmentalScripts
} = require("../../config/config");

function MemosHandler(db) {
    "use strict";

    const memosDAO = new MemosDAO(db);

    this.addMemos = (req, res, next) => {

        memosDAO.insert(req.body.memo, (err, docs) => {
            if (err) return next(err);
            this.displayMemos(req, res, next);
        });
    };

    this.displayMemos = (req, res, next) => {

        const {
            userId
        } = req.session;

        memosDAO.getAllMemos((err, docs) => {
            if (err) return next(err);
            const sanitizedMemos = docs.map(item => {
                // If memo is stored as a string, escape it; adjust if your memo has a different structure.
                return typeof item === 'string' ? escapeHtml(item) : item;
            });
            return res.render("memos", {
                memosList: sanitizedMemos,
                userId: userId,
                environmentalScripts
            });
        });
    };

}

module.exports = MemosHandler;
