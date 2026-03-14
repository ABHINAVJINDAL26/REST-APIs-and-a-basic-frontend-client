const mongoose = require("mongoose");

const connectDB = async () => {
  await mongoose.connect(process.env.MONGO_URI);
  // eslint-disable-next-line no-console
  console.log("MongoDB connected");
};

module.exports = connectDB;
