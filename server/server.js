
require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to CineMate Backend!");
});

// Get popular movies from TMDB
app.get("/api/movies/popular", async (req, res) => {

    const token = process.env.TMDB_ACCESS_TOKEN;

    if (!token) {
        return res.status(500).json({
            error: "TMDB token is missing!"
        });
    }

    try {
        const response = await fetch(
            "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
            {
                headers: {
                    Authorization: `Bearer ${token}`,
                    accept: "application/json"
                }
            }
        );

        const data = await response.json();

        if (!response.ok) {
            return res.status(response.status).json({
                error: "TMDB request failed",
                details: data.status_message
            });
        }

        res.json(data);

    } catch (error) {
        console.error("TMDB Error:", error);

        res.status(500).json({
            error: "Something went wrong!"
        });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`CineMate server running on port ${PORT}`);
});
