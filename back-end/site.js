class Importacoes {
    static importar() {
        return {
            bcrypt: require('bcrypt'),
            express: require('express'),
            sequelize: require('../src/config/banco'),
            usuario: require('../src/modelo/Usuario'),
            telefone: require('../src/modelo/Telefone'),
            solicitacao: require('../src/modelo/Solicitacao'),
            objeto: require('../src/modelo/Objeto'),
            local: require('../src/modelo/Local'),
            etiqueta: require('../src/modelo/Etiqueta'),
            EtiquetaObjeto: require('../src/modelo/Etiqueta_Objeto'),
            categoria: require('../src/modelo/Categoria'),
        //associacoes : require('../src/modelo/Associacoes')
        }
    }
}
const importado = Importacoes.importar()
const app = importado.express();
const porta = 3000;

app.use(importado.express.urlencoded({ extended: true }));
app.use(importado.express.json());

app.post('/cadastro', async (req, res) => {
    const {Senha,Usuario} = req.body;
    try{
        const NovoUsuario = await importado.usuario.create({senha: Senha, usuario: Usuario});
        res.status(201).json(NovoUsuario);
    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        res.status(500).json({ error: 'Erro ao criar usuário' });
    }
});//o wendel tem que adicionar todos os campos de usuario para o cadastro

app.post('/login', async (req, res) => {
    const {Usuario, Senha} = req.body;
    const ProcurarUsuario = await importado.usuario.findOne({ where: { email: Usuario } });
if(ProcurarUsuario) {
    
})
importado.sequelize.sync().then(() => {
    console.log(`Banco de dados conectado com sucesso!`);
    app.listen(porta, () => {
        console.log(`Example app listening on port ${porta}`);
    });
});
