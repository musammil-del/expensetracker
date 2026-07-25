const mysql = require("mysql2");

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "123456",
    database: "expensetracker",
    port: 3306
});

db.connect((err) => {
    if (err) {
        console.log(err);
    } else {
        console.log("เชื่อมต่อฐานข้อมูลสำเร็จ");
    }
});

module.exports = db;