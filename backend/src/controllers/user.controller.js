import User from "../models/User.model.js";


// GET ALL USERS (Admin Only)
export const getAllUsers = async (req, res) => {
  try {
    // Password hata kar saare users lao, naye users pehle (sort)
    const users = await User.find({}).select("-password").sort({ createdAt: -1 });
    res.status(200).json(users);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};

// FIND SINGLE USER BY EMAIL (Admin Only)
export const getUserByEmail = async (req, res) => {
  try {
    const { email } = req.params;
    
    // Email se find karo
    const user = await User.findOne({ email: email }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User nahi mila bhai!" });
    }

    res.status(200).json(user);
  } catch (error) {
    res.status(500).json({ message: "Server error: " + error.message });
  }
};