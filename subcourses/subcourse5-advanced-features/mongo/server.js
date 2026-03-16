const express = require('express');
const mongoose = require('./db');
const Student = require('./studentModel');
const app = express();
app.use(express.json());

// Search, filter, and pagination
app.get('/students', async (req, res) => {
  const { name, email, limit = 10, skip = 0 } = req.query;
  let filter = {};
  if (name) filter.name = { $regex: name, $options: 'i' };
  if (email) filter.email = { $regex: email, $options: 'i' };

  try {
    const students = await Student.find(filter)
      .limit(Number(limit))
      .skip(Number(skip));
    res.json(students);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ...existing code...
