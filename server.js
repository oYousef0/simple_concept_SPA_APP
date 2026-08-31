const express = require("express");

const app = express();
const router = require("./routes/api.js");
const path = require('path');
const PORT = process.env.PORT;

// Middlewares
app.use(express.json());
app.use(express.static(path.join(__dirname, "Front-end")));
app.use('/api', router);

app.use((err, req, res, next) => {
    console.error(`Error Handling : `, err.stack);

    res.status(err.status || 500).json({
        success: false,
        message: "Internal Server Error"
    });
});

app.get(`{*splat}`, (req, res) => {
    res.sendFile(path.join(__dirname, 'Front-end', 'index.html'));
});

const server = app.listen(PORT, () => console.log("server has been running"));
server.on('error', (err) => {
    console.error(`Error While Running : `, err);
})