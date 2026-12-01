const Sequelize = require('sequelize');
const path = require('path');

const sequelize = new Sequelize(
    'banco',
    null,
    null,
    {
        dialect: 'sqlite',
        storage: path.join(__dirname, '../../banco/banco.sqlite')
    }
);

module.exports = sequelize;