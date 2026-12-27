require("dotenv").config();
const mongoose = require("mongoose");

const connectToMongo = () => {
  if (mongoose.connection.readyState >= 1) {
    return Promise.resolve(mongoose.connection);
  }

  return mongoose
    .connect(process.env.MONGODB_URI)
    .then((conn) => {
      console.log("Connected to MongoDB Successfully");
      return conn;
    })
    .catch((error) => {
      console.error("Error connecting to MongoDB", error);
    });
};

module.exports = connectToMongo;
