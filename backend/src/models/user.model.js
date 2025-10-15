const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    fullname: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
    },
  },
  {
    timestamps: true,  // jb hum aese timeStamps dete hain to automatically user createdAt and user updatedAt ajata hai document mai.
  }
);

const userModel = mongoose.model('user', userSchema)

module.exports = userModel