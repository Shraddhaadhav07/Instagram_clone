const mongoose = require("mongoose");
const connection = async () => {
  try {
    await mongoose.connect(
      "mongodb+srv://shraddha_db:shraddha@cluster0.rz7xkop.mongodb.net/InstagramDB",
    );
    console.log("Database connection successfully!");
    console.log(mongoose.connection.readyState);
  } catch (error) {
    console.log("Database connection failed!", error);
    console.log(mongoose.connection.readyState);
  }
};

connection();

module.exports = connection;