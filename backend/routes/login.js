const express = require("express");
const router = express.Router();
const db = require("../db"); // ถ้า login.js อยู่โฟลเดอร์ routes
const bcrypt = require("bcrypt");

router.post("/login", (req, res) => {

    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({
            success: false,
            message: "กรุณากรอก Username และ Password"
        });
    }

    db.query(
        "SELECT * FROM users WHERE username = ?",
        [username],
        async (err, results) => {

            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "เกิดข้อผิดพลาดของเซิร์ฟเวอร์"
                });
            }

            if (results.length === 0) {
                return res.status(401).json({
                    success: false,
                    message: "ไม่พบผู้ใช้งาน"
                });
            }

            const user = results[0];

            const match = await bcrypt.compare(password, user.password);

            if (!match) {
                return res.status(401).json({
                    success: false,
                    message: "รหัสผ่านไม่ถูกต้อง"
                });
            }

            // Login สำเร็จ
            return res.json({
                success: true,
                message: "Login Success",
                user: {
                    user_id: user.user_id,
                    fullname: user.fullname,
                    username: user.username,
                    email: user.email
                }
            });

        }
    );

});

module.exports = router;