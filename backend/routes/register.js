const express = require("express");
const router = express.Router();
const db = require("../db");
const bcrypt = require("bcrypt");

router.post("/register", async (req, res) => {

    const { fullname, username, password } = req.body;

    const hash = await bcrypt.hash(password, 10);

    db.query(
        "INSERT INTO users(fullname,username,password) VALUES(?,?,?)",
        [fullname, username, hash],
        (err) => {

            if (err) return res.status(500).send(err);

            res.redirect("/login.html");
        }
    );

});

module.exports = router;