require('dotenv').config();
const { Sequelize } = require('sequelize');

const env = process.env;

const config = {
  development: {
    username: env.DB_USER,
    password: env.DB_PASSWORD,
    database: env.DB_NAME,
    host: env.DB_HOST,
    port: parseInt(env.DB_PORT),
    dialect: 'postgres',
    logging: false
  }
};

const currentEnv = env.NODE_ENV || 'development';
const dbConfig = config[currentEnv];

const sequelize = new Sequelize(
  dbConfig.database,
  dbConfig.username,
  dbConfig.password,
  {
    host: dbConfig.host,
    port: dbConfig.port,
    dialect: dbConfig.dialect,
    logging: dbConfig.logging
  }
);

module.exports = config;
module.exports.sequelize = sequelize;