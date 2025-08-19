const { Sequelize } = require('sequelize');

const sequelize = new Sequelize('music', 'root', 'adannaya', {
  host: 'localhost',
  dialect: 'mysql'
});


module.exports = sequelize;