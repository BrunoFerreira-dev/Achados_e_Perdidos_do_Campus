
const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Telefone = sequelize.define('Telefone', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true,
    },
    CPF_usuario: {
        type: DataTypes.STRING,
        allowNull: false,
        references: {
            model: 'Usuarios',
            key: 'CPF'
        }
    },
    telefone: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

module.exports = Telefone;
