const userModel = require("../models/userModel");

// Controller pattern: each function handles the logic for one route.
// Routes file stays thin and just maps HTTP verbs/paths to these handlers.

// GET /api/users
const getAllUsers = (req, res) => {
  const users = userModel.getAll();
  res.status(200).json({ success: true, count: users.length, data: users });
};

// GET /api/users/:id
const getUserById = (req, res) => {
  const id = parseInt(req.params.id);
  const user = userModel.getById(id);

  if (!user) {
    return res.status(404).json({ success: false, message: `User with id ${id} not found` });
  }

  res.status(200).json({ success: true, data: user });
};

// POST /api/users
const createUser = (req, res) => {
  const { name, email, age } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "Name and email are required fields",
    });
  }

  const newUser = userModel.create({ name, email, age });
  res.status(201).json({ success: true, data: newUser });
};

// PUT /api/users/:id
const updateUser = (req, res) => {
  const id = parseInt(req.params.id);
  const { name, email, age } = req.body;

  // Only include fields that were actually sent, so a partial update
  // (e.g. just { age: 25 }) doesn't wipe out the other fields.
  const updates = {};
  if (name !== undefined) updates.name = name;
  if (email !== undefined) updates.email = email;
  if (age !== undefined) updates.age = age;

  const updatedUser = userModel.update(id, updates);

  if (!updatedUser) {
    return res.status(404).json({ success: false, message: `User with id ${id} not found` });
  }

  res.status(200).json({ success: true, data: updatedUser });
};

// DELETE /api/users/:id
const deleteUser = (req, res) => {
  const id = parseInt(req.params.id);
  const deletedUser = userModel.remove(id);

  if (!deletedUser) {
    return res.status(404).json({ success: false, message: `User with id ${id} not found` });
  }

  res.status(200).json({ success: true, message: "User deleted successfully", data: deletedUser });
};

module.exports = {
  getAllUsers,
  getUserById,
  createUser,
  updateUser,
  deleteUser,
};
