const express = require('express');
const app = express();
app.use(express.json());

const studentRoutes = require('./routes/studentRoutes');
app.use('/students', studentRoutes);

app.listen(3001, () => {
  console.log('MongoDB MVC server running on port 3001');
});
