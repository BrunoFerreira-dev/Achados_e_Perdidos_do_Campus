const multer = require('multer');
const upload = multer({ dest: 'uploads/' });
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
            //associacoes: require('../src/modelo/Associacoes')
        };
    }
}

const importado = Importacoes.importar();
const app = importado.express();
const porta = 3000;


app.use(importado.express.static(path.join(__dirname, '../Html')));

app.use(importado.express.urlencoded({ extended: true }));
app.use(importado.express.json());


app.post('/cadastro', async (req, res) => {
    const {
        cpf,
        nome,
        email,
        Senha,
        sexo,
        endereco,
        data_nascimento,
        telefone
    } = req.body;

    const transacao = await importado.sequelize.transaction();

    try {
        const NovoUsuario = await importado.usuario.create({
            CPF: cpf.replace(/\D/g, ''),
            nome: nome,
            email: email,
            senha: Senha,
            sexo: sexo,
            endereco: endereco,
            data_nasc: data_nascimento
        }, { transaction: transacao });

        await importado.telefone.create({
            telefone: telefone.replace(/\D/g, ''),
            CPF_usuario: NovoUsuario.CPF
        }, { transaction: transacao });

        await transacao.commit();

        return res.redirect('/inicio.html');

    } catch (error) {
        await transacao.rollback();

        console.error('Erro ao criar usuário:', error);

        return res.status(500).send('Erro ao criar usuário.');
    }
});


app.post('/login', async (req, res) => {
    const { email, Senha } = req.body;

    try {
        const ProcurarUsuario = await importado.usuario.findOne({
            where: { email: email }
        });

        if (
            ProcurarUsuario &&
            await ProcurarUsuario.validPassword(Senha)
        ) {
            return res.redirect('/inicio.html');

        } else {
            return res.status(401).send(`
                <h1>Login inválido</h1>
                <p>E-mail ou senha incorretos.</p>
                <a href="/login.html">Tentar novamente</a>
            `);
        }

    } catch (error) {
        console.error('Erro ao realizar login:', error);

        return res.status(500).send('Erro ao realizar login.');
    }
});

//minhas mudanças
app.post('/objeto', upload.single('foto'), async (req, res) => {
    const {
        categoria_id,
        data,
        descricao,
        local_nome,
        local_endereco,
        etiqueta_cor,
        etiqueta_marca,
        etiqueta_material
    } = req.body;

    const transacao = await importado.sequelize.transaction();

    try {
        const categoria = await importado.categoria.findById(categoria_id);

        if (!categoria) {
            await transacao.rollback();
            return res.status(404).send('Categoria não encontrada.');
        }

        // 1. Cria o Local primeiro para obter o ID
        // ATENÇÃO: Confira no seu arquivo src/modelo/Local.js se as colunas se chamam 'nome' e 'endereco'
        const novoLocal = await importado.local.create({
            nome: local_nome,
            endereco: local_endereco
        }, { transaction: transacao });

        // 2. Cria o Objeto usando o id do novoLocal e da categoria
        // ATENÇÃO: Confira no seu Objeto.js se há coluna para foto (ex: imagem ou foto) ou CPF_usuario
        const novoObjeto = await importado.objeto.create({
            descricao: descricao,
            data_encontrado: data,
            id_categoria: categoria.id,
            id_local: novoLocal.id
        }, { transaction: transacao });

        // 3. (Opcional) Se quiser já salvar a Etiqueta e vincular ao Objeto:
        /*
        const novaEtiqueta = await importado.etiqueta.create({
            cor: etiqueta_cor,
            marca: etiqueta_marca,
            material: etiqueta_material
        }, { transaction: transacao });

        await importado.EtiquetaObjeto.create({
            id_objeto: novoObjeto.id,
            id_etiqueta: novaEtiqueta.id
        }, { transaction: transacao });
        */

        await transacao.commit();
        return res.redirect('/inicio.html');

    } catch (error) {
        await transacao.rollback();
        console.error('Erro ao cadastrar objeto:', error);
        return res.status(500).send('Erro ao cadastrar objeto.');
    }
});


//fim das minhas mudanças


importado.sequelize.sync().then(() => {
    console.log('Banco de dados conectado com sucesso!');

    app.listen(porta, () => {
        console.log(`Servidor funcionando na porta ${porta}`);
    });

}).catch((error) => {
    console.error('Erro ao conectar com o banco de dados:', error);
});
