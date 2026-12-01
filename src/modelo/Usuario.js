const { DataTypes } = require('sequelize');

const sequelize = require('../config/banco');
const bcrypt = require('bcrypt');

const Usuario = sequelize.define('Usuario', {
    CPF: {
        type: DataTypes.STRING,
        primaryKey: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    },
    email: {
        type: DataTypes.STRING,
        allowNull: false,
        unique: true,
        validate: {
            isEmail: true
        }
    },
    senha: {
        type: DataTypes.STRING,
        allowNull: false
    },
    sexo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    endereco: {
        type: DataTypes.STRING,
        allowNull: false
    },
    data_nasc: {
        type: DataTypes.DATE,
        allowNull: false
    }
}, {
    hooks: {
        beforeCreate: async (usuario) => {
            if (usuario.senha) {
                usuario.senha = await bcrypt.hash(usuario.senha, 10);
            }
        },

        beforeUpdate: async (usuario) => {
            if (usuario.changed('senha')) {
                usuario.senha = await bcrypt.hash(usuario.senha, 10);
            }
        }
    },
    instanceMethods: {
        validPassword: async function(senha) {
            return await bcrypt.compare(senha, this.senha);
        }
    }
});

module.exports = Usuario;
