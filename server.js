
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
const Project = require("./models/Project");

app.use(cors());
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully!");
    })
    .catch((error) => {
        console.log("MongoDB Connection Error:", error);
    });

// Add Project API (POST)
app.post("/api/projects", async (req, res) => {
    try {
        const newProject = new Project(req.body);
        await newProject.save();

        res.status(201).json({
            message: "Project added successfully!",
            project: newProject
        });
    } catch (error) {
        res.status(500).json({
            message: "Error adding project",
            error: error.message
        });
    }
});

// Get All Projects API (GET)
app.get("/api/projects", async (req, res) => {
    try {
        const projects = await Project.find();
        res.json(projects);
    } catch (error) {
        res.status(500).json({
            message: "Error fetching projects",
            error: error.message
        });
    }
});

// Home Route
app.get("/", (req, res) => {
    res.send("My Portfolio Backend is Running!");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
