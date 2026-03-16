// Student model for PostgreSQL
const pool = require('../db');

const Student = {
  async findAll() {
    return (await pool.query('SELECT * FROM students')).rows;
  },
  async findById(id) {
    return (await pool.query('SELECT * FROM students WHERE id = $1', [id])).rows[0];
  },
  async create({ name, email }) {
    return (await pool.query(
      'INSERT INTO students (name, email) VALUES ($1, $2) RETURNING *',
      [name, email]
    )).rows[0];
  },
  async update(id, { name, email }) {
    return (await pool.query(
      'UPDATE students SET name = $1, email = $2 WHERE id = $3 RETURNING *',
      [name, email, id]
    )).rows[0];
  },
  async delete(id) {
    return (await pool.query('DELETE FROM students WHERE id = $1 RETURNING *', [id])).rows[0];
  }
};

module.exports = Student;
