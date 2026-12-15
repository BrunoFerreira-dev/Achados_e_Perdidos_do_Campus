const { DataTypes } = require('sequelize');
const sequelize = require('../config/banco');

const Categoria = sequelize.define('Categoria', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        primaryKey: true
    },
    nome: {
        type: DataTypes.STRING,
        allowNull: false
    }
});

Categoria.afterSync(async () => {
    await Categoria.bulkCreate(
        [
            { id: 1, nome: "Eletrônicos" },
            { id: 2, nome: "Documentos" },
            { id: 3, nome: "Roupas e Acessórios" },
            { id: 4, nome: "Chaves" },
            { id: 5, nome: "Outros" }
        ],
        { ignoreDuplicates: true }
    );
});

module.exports = Categoria;