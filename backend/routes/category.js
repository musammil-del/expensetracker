const express = require("express");
const router = express.Router();
const db = require("../db");

// ==========================
// แสดงหมวดหมู่ทั้งหมด
// GET /categories
// ==========================
router.get("/categories", (req, res) => {

    const sql = `
        SELECT *
        FROM categories
        ORDER BY category_name ASC
    `;

    db.query(sql, (err, results) => {

        if (err) {
            return res.status(500).json(err);
        }

        res.json(results);

    });

});

// ==========================
// เพิ่มหมวดหมู่
// POST /categories
// ==========================
router.post("/categories", (req, res) => {

    const {
        category_name,
        type
    } = req.body;

    const sql = `
        INSERT INTO categories
        (
            category_name,
            type
        )
        VALUES (?,?)
    `;

    db.query(
        sql,
        [
            category_name,
            type
        ],
        (err, result) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "เพิ่มหมวดหมู่สำเร็จ",
                category_id: result.insertId
            });

        }
    );

});

// ==========================
// แก้ไขหมวดหมู่
// PUT /categories/:id
// ==========================
router.put("/categories/:id", (req, res) => {

    const id = req.params.id;

    const {
        category_name,
        type
    } = req.body;

    const sql = `
        UPDATE categories
        SET
            category_name=?,
            type=?
        WHERE category_id=?
    `;

    db.query(
        sql,
        [
            category_name,
            type,
            id
        ],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "แก้ไขหมวดหมู่สำเร็จ"
            });

        }
    );

});

// ==========================
// ลบหมวดหมู่
// DELETE /categories/:id
// ==========================
router.delete("/categories/:id", (req, res) => {

    const id = req.params.id;

    db.query(
        "DELETE FROM categories WHERE category_id=?",
        [id],
        (err) => {

            if (err) {
                return res.status(500).json(err);
            }

            res.json({
                message: "ลบหมวดหมู่สำเร็จ"
            });

        }
    );

});

module.exports = router;