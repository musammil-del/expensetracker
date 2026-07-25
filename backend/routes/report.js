const express = require("express");
const router = express.Router();
const db = require("../db");

// ===============================
// รายงานสรุปรายรับ-รายจ่าย
// GET /report/:user_id?start=2026-01-01&end=2026-12-31
// ===============================
router.get("/report/:user_id", (req, res) => {

    const user_id = req.params.user_id;
    const start = req.query.start;
    const end = req.query.end;

    const summarySQL = `
        SELECT
            SUM(CASE WHEN type='income' THEN amount ELSE 0 END) AS total_income,
            SUM(CASE WHEN type='expense' THEN amount ELSE 0 END) AS total_expense
        FROM transactions
        WHERE user_id=?
        AND transaction_date BETWEEN ? AND ?
    `;

    db.query(summarySQL, [user_id, start, end], (err, summary) => {

        if (err) {
            return res.status(500).json(err);
        }

        const income = Number(summary[0].total_income || 0);
        const expense = Number(summary[0].total_expense || 0);

        const chartSQL = `
            SELECT
                c.category_name,
                SUM(t.amount) AS total
            FROM transactions t
            JOIN categories c
                ON t.category_id = c.category_id
            WHERE
                t.user_id=?
                AND t.transaction_date BETWEEN ? AND ?
            GROUP BY c.category_name
            ORDER BY total DESC
        `;

        db.query(chartSQL, [user_id, start, end], (err2, chart) => {

            if (err2) {
                return res.status(500).json(err2);
            }

            res.json({

                total_income: income,

                total_expense: expense,

                balance: income - expense,

                chart: chart

            });

        });

    });

});

module.exports = router;