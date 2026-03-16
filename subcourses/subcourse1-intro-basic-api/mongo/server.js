const express = require('express');
const app = express();
app.use(express.json());

let students = [];

app.get('/students', (req, res) => {
  res.json(students);
});

app.post('/students', (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) return res.status(400).json({ error: 'Name and email required' });
  const student = { id: students.length + 1, name, email };
  students.push(student);
  res.status(201).json(student);
});

app.listen(3001, () => {
  console.log('Basic API server running on port 3001');
});
