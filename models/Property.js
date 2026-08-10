const mongoose = require('mongoose');

const propertySchema = new mongoose.Schema({
  _id: { type: Number }, // እራስህ 1, 2, 3 ብለህ ለመስጠት
  title: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  isVerified: { type: Boolean, default: false }
}, { timestamps: true });

module.exports = mongoose.model('Property', propertySchema);