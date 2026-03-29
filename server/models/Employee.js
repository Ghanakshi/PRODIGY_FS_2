const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Employee = sequelize.define('Employee', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  name: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { notEmpty: true },
  },
  email: {
    type: DataTypes.STRING,
    allowNull: false,
    unique: true,
    validate: { isEmail: true, isLowercase: true },
  },
  phone: {
    type: DataTypes.STRING,
    allowNull: false,
    validate: { isNumeric: true, len: [10, 15] },
  },
  department: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  jobTitle: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  salary: {
    type: DataTypes.FLOAT,
    allowNull: false,
    validate: { min: 0 },
  },
  dateOfJoining: {
    type: DataTypes.DATEONLY,
    allowNull: false,
  },
  // Soft delete enabled via paranoid mode
}, { 
  timestamps: true,
  paranoid: true, // Enable soft-delete (adds deletedAt column)
});

module.exports = Employee;
