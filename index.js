// ===============================
// index.js – Server Entry Point
// ===============================

// Core imports
const express = require("express");
const cors = require("cors");
require("dotenv").config();

// MongoDB
const { MongoClient, ServerApiVersion } = require("mongodb");

// App initialization
const app = express();

// ===============================
// Middleware
// ===============================
app.use(cors());
app.use(express.json());

// ===============================
// Port
// ===============================
const port = process.env.PORT || 5000;

// ===============================
// MongoDB Connection
// ===============================
const uri = process.env.URI;

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

// ===============================
// Database Runner
// ===============================
async function run() {
  try {
    await client.connect();
    console.log("Connected to MongoDB");



  

    // Health check
    app.get("/", (req, res) => {
      res.send("Server is running 🚀");
    });


  } catch (error) {
    console.error(error);
  }
}
run().catch(console.dir);

// ===============================
// Server Listener
// ===============================
app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}`);
});
