const mongoose = require('mongoose');

const contactSchema = new mongoose.Schema({
  user_id: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref: 'User',
  },
  // Assuming user is a reference to the User model
  name: {
    type: String,
    required: [true, "Please add a name"],
  },
  email: {
    type: String,
    required: [true, "Please add an email"],
  },
  phone: {
    type: String,
    required: [true, "Please add a phone number"],
  },
});

module.exports = mongoose.model("Contact", contactSchema);
