require("dotenv").config();

const express = require("express");
const cors = require("cors");
const path = require("path");

const connectDB = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static(path.join(__dirname, "public")));

// API Routes
app.use("/api/students", require("./routes/studentRoutes"));

const startServer = async () => {
    try {
        await connectDB();

        app.listen(process.env.PORT || 3000, () => {
            console.log("Server running on port 3000");
        });

    } catch (error) {
        console.log("Server Failed:", error.message);
    }
};

startServer();