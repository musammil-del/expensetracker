const express = require("express");
const router = express.Router();
const db = require("../db");

// ==========================
// แสดงรายการทั้งหมด
// GET /transactions/:user_id
// ==========================
router.get("/transactions/:user_id", (req, res) => {

    const user_id = req.params.user_id;

    const sql = `
        SELECT
            t.transaction_id,
            t.type,
            c.category_name,
            t.amount,
            t.description,
            t.transaction_date
        FROM transactions t
        JOIN categories c
            ON t.category_id = c.category_id
        WHERE t.user_id = ?
        ORDER BY t.transaction_date DESC
    `;

    db.query(sql, [user_id], (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

// ==========================
// เพิ่มรายการ
// POST /transactions
// ==========================
router.post("/transactions", (req, res) => {

    const {
        user_id,
        category_id,
        type,
        amount,
        description,
        transaction_date
    } = req.body;

    const sql = `
        INSERT INTO transactions
        (
            user_id,
            category_id,
            type,
            amount,
            description,
            transaction_date
        )
        VALUES (?,?,?,?,?,?)
    `;

    db.query(
        sql,
        [
            user_id,
            category_id,
            type,
            amount,
            description,
            transaction_date
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "เพิ่มรายการสำเร็จ",
                transaction_id: result.insertId
            });

        }
    );

});

// ==========================
// แก้ไขรายการ
// PUT /transactions/:id
// ==========================
router.put("/transactions/:id", (req, res) => {

    const id = req.params.id;

    const {
        category_id,
        type,
        amount,
        description,
        transaction_date
    } = req.body;

    const sql = `
        UPDATE transactions
        SET
            category_id=?,
            type=?,
            amount=?,
            description=?,
            transaction_date=?
        WHERE transaction_id=?
    `;

    db.query(
        sql,
        [
            category_id,
            type,
            amount,
            description,
            transaction_date,
            id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "แก้ไขข้อมูลสำเร็จ"
            });

        }
    );

});

// ==========================
// ลบรายการ
// DELETE /transactions/:id
// ==========================
router.delete("/transactions/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM transactions WHERE transaction_id=?",
        [id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "ลบข้อมูลสำเร็จ"
            });

        }
    );

});

module.exports = router;