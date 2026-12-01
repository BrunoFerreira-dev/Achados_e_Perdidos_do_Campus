const Usuario = require('./Usuario');
const Telefone = require('./Telefone');
const Categoria = require('./Categoria');
const Local = require('./Local');
const Etiqueta = require('./Etiqueta');
const Objeto = require('./Objeto');
const Solicitacao = require('./Solicitacao');
const EtiquetaObjeto = require('./Etiqueta_Objeto'); // 1. Importado o modelo intermediário

// USUARIO E TELEFONE
Usuario.hasMany(Telefone, {
    foreignKey: 'CPF_usuario',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Telefone.belongsTo(Usuario, {
    foreignKey: 'CPF_usuario' // 2. Informada a mesma foreignKey para não criar coluna duplicada
});

// LOCAL E OBJETO
Local.hasMany(Objeto, {
    foreignKey: 'id_local',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Objeto.belongsTo(Local, {
    foreignKey: 'id_local' // 3. Corrigido 'BelongsTo' para 'belongsTo' + adicionada foreignKey
});

// CATEGORIA E OBJETO
Categoria.hasMany(Objeto, {
    foreignKey: 'id_categoria',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Objeto.belongsTo(Categoria, {
    foreignKey: 'id_categoria' // 4. Corrigido 'BelongsTo' para 'belongsTo' + adicionada foreignKey
});

// ETIQUETA E OBJETO (Relacionamento N:N)
Etiqueta.belongsToMany(Objeto, { // 5. Trocado 'BelongsTo' por 'belongsToMany'
    through: EtiquetaObjeto,
    foreignKey: 'id_etiqueta'
});
Objeto.belongsToMany(Etiqueta, { // 6. Trocado 'BelongsTo(Categoria)' por 'belongsToMany(Etiqueta)'
    through: EtiquetaObjeto,
    foreignKey: 'id_objeto'
});

// SOLICITACAO COM OBJETO E USUARIO
Objeto.hasMany(Solicitacao, {
    foreignKey: 'id_objeto',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Usuario.hasMany(Solicitacao, {
    foreignKey: 'CPF_usuario',
    onDelete: 'CASCADE',
    onUpdate: 'CASCADE'
});
Solicitacao.belongsTo(Objeto, { // 7. Separado em duas chamadas (belongsTo não aceita dois modelos juntos)
    foreignKey: 'id_objeto'
});
Solicitacao.belongsTo(Usuario, {
    foreignKey: 'CPF_usuario'
});