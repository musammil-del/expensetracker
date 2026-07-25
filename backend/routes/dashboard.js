const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/dashboard/:user_id", (req, res) => {

    const user_id = req.params.user_id;

    const sql = `
        SELECT
            SUM(CASE WHEN type='income' THEN amount ELSE 0 END) AS income,
            SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS expense
        FROM transactions
        WHERE user_id = ?;
    `;

    db.query(sql, [user_id], (err, result) => {

        if (err) return res.status(500).json(err);

        const income = result[0].income || 0;
        const expense = result[0].expense || 0;

        res.json({
            income,
            expense,
            balance: income - expense
        });

    });

});

module.exports = router;