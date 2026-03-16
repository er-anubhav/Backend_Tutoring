const mongoose = require('mongoose');

mongoose.connect('mongodb://localhost:27017/your_mongo_db', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

module.exports = mongoose;
