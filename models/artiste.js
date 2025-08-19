const { Sequelize, DataTypes, Model } = require('sequelize');
const sequelize = require('../database/database');
const { toDefaultValue } = require('sequelize/lib/utils');

class Artiste extends Model {}

Artiste.init(
  {
    // Model attributes are defined here
    id: {
        allowNull: false,
        primaryKey: true,
        type: DataTypes.UUID,
        defaultValue: DataTypes.UUIDV4
      },
      Name: {
        type: DataTypes.STRING,
        allowNull: false
      },
      Genre: {
        type: DataTypes.STRING,
        allowNull: false
      },
      Record_label: {
        type: DataTypes.STRING,
        allowNull: false
      },
      Country: {
        type: DataTypes.STRING,
        allowNull: false
      },
      is_married: {
        type: DataTypes.BOOLEAN,
        allowNull: false
      },
      Gender: {
        type: DataTypes.ENUM(['Male', 'Female']),
        allowNull: false
      },
  },
  {
    // Other model options go here
    sequelize, // We need to pass the connection instance
    modelName: 'Artistes', // We need to choose the model name,
    timestamps: true
  },
);

module.exports = Artiste