import Store from "../models/Store.js";

export const createStore = async (req, res) => {
  try {
    const store = await Store.create({ ...req.body, owner: req.user.id });
    res.status(201).json(store);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

export const getStores = async (req, res) => {
  try {
    const stores = await Store.find().populate("owner", "name email");
    res.json(stores);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
