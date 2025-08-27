const express = require("express");
const PORT = process.env.PORT || 5000;
const app = express();
const connectDB = require("./db/connect")
require("dotenv").config()

// Import routes
const tutorial_routes = require("./routes/tutorial");

// Basic route
app.get("/", (req, res) => {
  res.send("hello world");
});

// Use the tutorial routes
app.use("/api/tutorial", tutorial_routes);

const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URL);
    app.listen(PORT, () => {
      console.log(`Server is running on port ${PORT}`);
    });
  } catch (error) {
    console.log(error);
  }
};

start();
