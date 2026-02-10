const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(express.json());

// USER ROUTES
const userRoutes = require('./routes/userRoutes');
app.use('/api/users', userRoutes);

// FINANCE ROUTES
const financeRoutes = require('./routes/financeRoutes');
app.use('/api/finances', financeRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`Server berjalan di port ${PORT}`);
});
