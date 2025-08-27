const express = require("express");
const connectDB = require("./db/connect");
const Tutorial = require("./models/tutorial");
require("dotenv").config();
const tutorialJson = require("./html-tutorial.json");

const app = express();
app.use(express.json());

// ===== Insert Tutorials if not exist =====
const insertTutorials = async () => {
  const count = await Tutorial.countDocuments();
  if (count === 0) {
    await Tutorial.insertMany(tutorialJson);
    console.log("✅ Tutorials added successfully!");
  } else {
    console.log(`⚡ ${count} tutorials already exist, skipping insert.`);
  }
};

// ===== Advanced Get API =====
app.get("/tutorials", async (req, res) => {
  try {
    let { page = 1, limit = 10, sort, fields, category, search, minViews, maxViews } = req.query;

    page = parseInt(page);
    limit = parseInt(limit);

    // ===== Filtering =====
    let filter = {};
    if (category) filter.category = category;
    if (search) filter.title = { $regex: search, $options: "i" };
    if (minViews || maxViews) {
      filter.views = {};
      if (minViews) filter.views.$gte = Number(minViews);
      if (maxViews) filter.views.$lte = Number(maxViews);
    }

    // ===== Query =====
    let query = Tutorial.find(filter);

    // ===== Sorting =====
    if (sort) {
      query = query.sort(sort.split(",").join(" "));
    }

    // ===== Field Selection =====
    if (fields) {
      query = query.select(fields.split(",").join(" "));
    }

    // ===== Pagination =====
    query = query.skip((page - 1) * limit).limit(limit);

    // ===== Execute =====
    const tutorials = await query;
    const total = await Tutorial.countDocuments(filter);

    res.json({
      total,
      page,
      totalPages: Math.ceil(total / limit),
      count: tutorials.length,
      results: tutorials,
    });
  } catch (error) {
    console.error("❌ Error fetching tutorials:", error);
    res.status(500).json({ error: "Server Error" });
  }
});

// ===== Start Server =====
const start = async () => {
  try {
    await connectDB(process.env.MONGODB_URL);
    await insertTutorials();

    app.listen(5000, () => {
      console.log("🚀 Server running on port 5000");
    });
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
};

start();
