const path = require('path');

class Importacoes {
    static importar() {
        return {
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
            associacoes: require('../src/modelo/Associacoes')
        }
    }
}
const importado = Importacoes.importar();
const app = importado.express();
const porta = 3000;

app.use(importado.express.urlencoded({ extended: true }));
app.use(importado.express.json());
app.use(importado.express.static(path.join(__dirname, '../Html')));

app.post('/cadastro', async (req, res) => {
    const { cpf, nome, Usuario, Senha, sexo, endereco, data_nascimento, telefone } = req.body;
    try {
        const NovoUsuario = await importado.usuario.create({
            CPF: cpf,
            nome: nome,
            email: Usuario,
            senha: Senha,
            sexo: sexo,
            endereco: endereco,
            data_nasc: data_nascimento
        });

        await importado.telefone.create({
            numero: telefone,
            CPF_usuario: cpf
        });

        res.status(201).json({ message: 'Usuário criado com sucesso' });
    } catch (error) {
        console.error('Erro ao criar usuário:', error);
        res.status(500).json({ error: 'Erro ao criar usuário' });
    }
});

app.post('/login', async (req, res) => {
    try {
        const { Usuario, Senha } = req.body;
        const ProcurarUsuario = await importado.usuario.findOne({ where: { email: Usuario } });
        if (ProcurarUsuario) {
            if (Senha === ProcurarUsuario.senha) {
                return res.status(200).json({ message: 'Login realizado com sucesso' });
            } else {
                return res.status(401).json({ error: 'Usuário ou senha inválidos' });
            }
        } else {
            return res.status(401).json({ error: 'Usuário ou senha inválidos' });
        }
    } catch (error) {
        console.error('Erro ao realizar login:', error);
        res.status(500).json({ error: 'Erro ao realizar login' });
    }
});

importado.sequelize.sync().then(() => {
    console.log(`Banco de dados conectado com sucesso!`);
    app.listen(porta, () => {
        console.log(`Example app listening on port ${porta}`);
    });
});
