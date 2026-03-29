const { Sequelize } = require('sequelize');
const path = require('path');

const sequelize = new Sequelize({
  dialect: 'sqlite',
  storage: path.join(__dirname, '../database.sqlite'),
  logging: false, // Disable logs for cleaner output
});

const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log('🚀 SQLite Connected Successfully');
    // Sync models automatically
    await sequelize.sync();
    console.log('✅ Synchronized Tables to SQLite');
  } catch (error) {
    console.error('❌ Database Connection Error:', error);
  }
};

module.exports = { sequelize, connectDB };
