const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors());
app.use(express.json());

// ጊዜያዊ የቤት መረጃዎች (Dummy Data)
const properties = [
  { id: 1, title: 'Luxury Apartment', location: 'Addis Ababa', price: 15000, isVerified: true },
  { id: 2, title: 'Cozy Studio', location: 'Hawassa', price: 6000, isVerified: false }
];

// Test Route
app.get('/', (req, res) => {
  res.send('API is working!');
});

// GET Route
app.get('/api/properties', (req, res) => {
  res.json(properties);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});