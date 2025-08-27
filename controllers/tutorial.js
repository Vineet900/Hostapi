const tutorial = require("../models/tutorial");

const getalltutorial = async (req, res) => {
  try {
    const myData = await tutorial.find(req.query);  // Pass query params for filtering
    res.status(200).json({ myData });
  } catch (error) {
    console.error("Error fetching tutorials:", error);
    res.status(500).json({ message: "Error fetching tutorials" });
  }
};

const getalltutorialtesting = async (req, res) => {
  try {
    const myData = await tutorial.find({});  // Fetch all tutorials
    res.status(200).json({ myData });
  } catch (error) {
    console.error("Error fetching tutorials:", error);
    res.status(500).json({ message: "Error fetching tutorials" });
  }
};

module.exports = { getalltutorial, getalltutorialtesting };
