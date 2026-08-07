const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();

// Middleware
app.use(express.json());
app.use(cors());

// MongoDB Atlas Connection String
// ⚠️ USERNAME፣ PASSWORD እና CLUSTER_NAME የሚለውን በራሰህ አትreplace ማድረጉን አትርሳ!
const MONGO_URI = 'mongodb+srv://mygbiyanesh21mekuriaw_db_user:admin1234@cluster0.38prrqc.mongodb.net/rental_verification_db?retryWrites=true&w=majority';

// Database Connection
mongoose.connect(MONGO_URI)
  .then(() => {
    console.log('✅ MongoDB Atlas Connected Successfully!');
  })
  .catch((err) => {
    console.error('❌ MongoDB Connection Error:', err.message);
  });

// Basic Test Route
app.get('/', (req, res) => {
  res.send('Rental Property Verification Portal API is running...');
});

// Start Server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});