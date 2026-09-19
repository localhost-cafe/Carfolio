require('dotenv').config();
require('./config/env');

const express = require('express');
const cors = require('cors');

const { sequelize } = require('./config/database');

const authRoutes = require('./routes/authRoutes');

const app = express();
const env = process.env;
const PORT = env.PORT || 5000;

app.use(cors({
  origin: env.UI_URL || 'http://localhost:3000',
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
}));

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use((req, _res, next) => {
  console.log(`📥 ${req.method} ${req.url}`);
  console.log('Body:', req.body);
  next();
});

app.use('/auth', authRoutes);

(async function start() {
  try {
    await sequelize.authenticate();
    console.log('✅ Database connection established');

    app.listen(PORT, () => {
      console.log(`🚀 Server is running on http://localhost:${PORT}`);
      console.log(`📊 Database: ${env.DB_NAME}`);
    });
  } catch (err) {
    console.error('❌ Database connection failed:', err);
    process.exit(1);
  }
})();