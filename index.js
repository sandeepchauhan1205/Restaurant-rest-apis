import { configDotenv } from "dotenv";

configDotenv();

import express from "express";
import cors from "cors";
import connectDB from "./config/db.js";
import apiRoutes from "./routes/index.js";

connectDB(); // connect db

const PORT = process.env.PORT || "";

// rest object
const app = express();

// middleware
app.use(cors());
app.use(express.json());

// home route
app.get("/", (req, res) => {
  return res.status(200).send("Welcome to our App");
});

// api routes
app.use("/api/v1", apiRoutes);

app.listen(PORT, (req, res) => {
  console.log(`Server is running on ${PORT}`);
});
