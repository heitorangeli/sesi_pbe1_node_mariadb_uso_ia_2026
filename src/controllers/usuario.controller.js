const UsuarioModel = require('../models/usuario.model');

class UsuarioController {
    static listar(req, res) {
        UsuarioModel.findAll((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    }

    static buscarPorId(req, res) {
        const { id } = req.params;
        UsuarioModel.findById(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.length === 0) return res.status(404).json({ message: 'Registro não encontrado.' });
            res.json(results[0]);
        });
    }

    static criar(req, res) {
        UsuarioModel.create(req.body, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Criado com sucesso!', id: results.insertId });
        });
    }

    static atualizar(req, res) {
        const { id } = req.params;
        UsuarioModel.update(id, req.body, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Registro não encontrado.' });
            res.json({ message: 'Atualizado com sucesso!' });
        });
    }

    static deletar(req, res) {
        const { id } = req.params;
        UsuarioModel.delete(id, (err, results) => {
            if (err?.code === 'ER_ROW_IS_REFERENCED_2') {
                return res.status(409).json({
                    message: 'Não é possível excluir o usuário porque existem registros de uso vinculados.'
                });
            }
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Registro não encontrado.' });
            res.json({ message: 'Removido com sucesso!' });
        });
    }

    static login(req, res) {
        const { email, senha } = req.body;

        UsuarioModel.login(email, senha, (err, results) => {
            if (err) {
                console.error(err);
                return res.status(500).json({ erro: 'Erro interno ao realizar login' });
            }
            
            if (results.length === 0) {
                return res.status(401).json({ mensagem: 'Acesso negado, credenciais inválidas' });
            }
            
            return res.status(200).json({
                mensagem: 'Login realizado com sucesso!',
                usuario: results[0]
            });
        });
    }
}

module.exports = UsuarioController;