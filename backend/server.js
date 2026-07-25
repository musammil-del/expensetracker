const express = require("express");
const session = require("express-session");
const path = require("path");

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(session({
    secret: "expense_tracker_secret",
    resave: false,
    saveUninitialized: false
}));

// ให้ Express อ่านไฟล์ในโฟลเดอร์ public
app.use(express.static(path.join(__dirname, "public")));

// Routes
app.use("/", require("./routes/login"));
app.use("/", require("./routes/register"));
app.use("/", require("./routes/dashboard"));
app.use("/", require("./routes/transaction"));
app.use("/", require("./routes/report"));
app.use("/", require("./routes/category"));

// หน้าแรก
app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "public", "login.html"));
});

app.listen(3000, () => {
    console.log("Server Running : http://localhost:3000");
});