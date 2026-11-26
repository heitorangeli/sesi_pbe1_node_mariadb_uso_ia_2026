const UsoiaModel = require('../models/usoia.model');

class UsoiaController {
    static listar(req, res) {
        UsoiaModel.findAll((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.json(results);
        });
    }

    static buscarPorId(req, res) {
        const { id } = req.params;
        UsoiaModel.findById(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.length === 0) return res.status(404).json({ message: 'Registro não encontrado.' });
            res.json(results[0]);
        });
    }

    static criar(req, res) {
        UsoiaModel.create(req.body, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            res.status(201).json({ message: 'Criado com sucesso!', id: results.insertId });
        });
    }

    static atualizar(req, res) {
        const { id } = req.params;
        UsoiaModel.update(id, req.body, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Registro não encontrado.' });
            res.json({ message: 'Atualizado com sucesso!' });
        });
    }

    static deletar(req, res) {
        const { id } = req.params;
        UsoiaModel.delete(id, (err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            if (results.affectedRows === 0) return res.status(404).json({ message: 'Registro não encontrado.' });
            res.json({ message: 'Removido com sucesso!' });
        });
    }

    static overview(req, res) {
        UsoiaModel.overview((err, results) => {
            if (err) return res.status(500).json({ error: err.message });
            const riscos = {
                Alto: 0,
                Médio: 0,
                Baixo: 0,
                Total: 0
            };
            results.forEach((r) => {
                if (r.nivelRisco == 'Alto') {
                    riscos.Alto++;
                    riscos.Total++;
                } else if (r.nivelRisco == 'Medio') {
                    riscos.Médio++;
                    riscos.Total++;
                } else if (r.nivelRisco == 'Baixo') {
                    riscos.Baixo++;
                    riscos.Total++;
                }
            });
            res.json(riscos);
        });
    }
}

module.exports = UsoiaController;
