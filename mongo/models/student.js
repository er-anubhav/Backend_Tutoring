// Student model for MongoDB
const mongoose = require('../db');

const studentSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true }
});

module.exports = mongoose.model('Student', studentSchema);
