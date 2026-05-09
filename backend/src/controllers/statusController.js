const Status = require("../models/Status");
const User = require("../models/User");

// Add a new status
const addStatus = async (req, res) => {
  try {
    const { caption } = req.body;
    const userId = req.user._id; 
    const image = req.file?.path; 

    if (!image) return res.status(400).json({ message: "Image is required" });


    const newStatus = await Status.create({ userId, image, caption });
    res.status(201).json(newStatus);
  } catch (err) {
    console.error("Error adding status:", err);
    res.status(500).json({ message: err.message });
  }
};

const getStatuses = async (req, res) => {
  try {
    const userId = req.user._id;

    // Get all users in contact list (replace this logic with your contacts)
    const contacts = await User.find(); 

    // Get statuses of contacts
    const statuses = await Status.find({ userId: { $in: contacts.map(c => c._id) } })
      .sort({ createdAt: -1 })
      .populate("userId", "name image"); // get user info with status

    res.json(statuses);
  } catch (err) {
    console.error("Error fetching statuses:", err);
    res.status(500).json({ message: err.message });
  }
};

module.exports = { addStatus, getStatuses };

