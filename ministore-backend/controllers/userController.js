import User from "../models/User.js";

// Get all users (admin only)
export const getUsers = async (req, res) => {
  try {
    const users = await User.find({}, "-password");
    res.json(users);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Promote user to seller or admin
export const promoteUser = async (req, res) => {
  const { id } = req.params;
  const { to } = req.body; // 'seller' or 'admin'
  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (to === "seller") user.isSeller = true;
    if (to === "admin") user.isAdmin = true;
    await user.save();
    res.json({ message: `User promoted to ${to}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Demote user from seller or admin
export const demoteUser = async (req, res) => {
  const { id } = req.params;
  const { from } = req.body; // 'seller' or 'admin'
  try {
    const user = await User.findById(id);
    if (!user) return res.status(404).json({ message: "User not found" });
    if (from === "seller") user.isSeller = false;
    if (from === "admin") user.isAdmin = false;
    await user.save();
    res.json({ message: `User demoted from ${from}` });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Delete user
export const deleteUser = async (req, res) => {
  const { id } = req.params;
  try {
    await User.findByIdAndDelete(id);
    res.json({ message: "User deleted" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
