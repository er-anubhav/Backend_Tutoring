const express = require('express');
const pool = require('./db');
const app = express();
app.use(express.json());

// Search, filter, and pagination
app.get('/students', async (req, res) => {
  const { name, email, limit = 10, skip = 0 } = req.query;
  let query = 'SELECT * FROM students';
  let params = [];
  let conditions = [];

  if (name) {
    conditions.push('name ILIKE $' + (params.length + 1));
    params.push(`%${name}%`);
  }
  if (email) {
    conditions.push('email ILIKE $' + (params.length + 1));
    params.push(`%${email}%`);
  }
  if (conditions.length) {
    query += ' WHERE ' + conditions.join(' AND ');
  }
  query += ` ORDER BY id LIMIT $${params.length + 1} OFFSET $${params.length + 2}`;
  params.push(Number(limit));
  params.push(Number(skip));

  try {
    const result = await pool.query(query, params);
    res.json(result.rows);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ...existing code...
