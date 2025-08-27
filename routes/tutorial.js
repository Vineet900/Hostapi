const express = require('express');  // Correct the require statement
const router = express.Router();  // Initialize the router

// Destructure the functions from the tutorial model
const { getalltutorial, getalltutorialtesting } = require("../controllers/tutorial");

// Set up the routes
router.route("/").get(getalltutorial);  // Get all tutorials
router.route("/testing").get(getalltutorialtesting);  // Get all testing tutorials

// Export the router
module.exports = router;
