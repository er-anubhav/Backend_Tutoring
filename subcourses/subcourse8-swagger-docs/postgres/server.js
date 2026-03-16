const express = require('express');
const { swaggerUi, specs } = require('./swagger');
const app = express();
app.use(express.json());

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(specs));

/**
 * @swagger
 * /students:
 *   get:
 *     summary: Get all students
 *     responses:
 *       200:
 *         description: List of students
 */
app.get('/students', (req, res) => {
  // ...existing code...
});

// ...existing code...

app.listen(3000, () => {
  console.log('Postgres Swagger API server running on port 3000');
});
