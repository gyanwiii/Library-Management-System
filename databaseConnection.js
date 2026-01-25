const mongoose = require('mongoose');

function DbConnection() {
    const DB_URL = process.env.MONGO_URI;

    mongoose.connect(DB_URL)
  .then(() => console.log("✅ MongoDB connected successfully"))
  .catch(err => {
    console.error(err.message);
    process.exit(1);
  });

}

module.exports = DbConnection;
