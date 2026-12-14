const Siniestros = require('../models/Siniestros');

exports.getAllSiniestros = async (req, res) => {
    try {
        const siniestros = await Siniestros.getAll();
        res.json(siniestros);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getSiniestroById = async (req, res) => {
    try {
        const siniestro = await Siniestros.getById(req.params.id);
        if (!siniestro) return res.status(404).json({ message: 'Siniestro no encontrado' });
        res.json(siniestro);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createSiniestro = async (req, res) => {
    try {
        const insertId = await Siniestros.create(req.body);
        res.status(201).json({ message: 'Siniestro registrado correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateSiniestro = async (req, res) => {
    try {
        const updated = await Siniestros.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Siniestro no encontrado o sin cambios' });
        res.json({ message: 'Siniestro actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteSiniestro = async (req, res) => {
    try {
        const deleted = await Siniestros.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Siniestro no encontrado' });
        res.json({ message: 'Siniestro dado de baja correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};