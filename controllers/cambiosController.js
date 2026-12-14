const Cambios = require('../models/Cambios');

exports.getAllCambios = async (req, res) => {
    try {
        const cambios = await Cambios.getAll();
        res.json(cambios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getCambioById = async (req, res) => {
    try {
        const cambio = await Cambios.getById(req.params.id);
        if (!cambio) return res.status(404).json({ message: 'Cambio no encontrado' });
        res.json(cambio);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createCambio = async (req, res) => {
    try {
        const insertId = await Cambios.create(req.body);
        res.status(201).json({ message: 'Cambio creado correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCambio = async (req, res) => {
    try {
        const updated = await Cambios.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Cambio no encontrado o sin cambios' });
        res.json({ message: 'Cambio actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCambio = async (req, res) => {
    try {
        const deleted = await Cambios.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Cambio no encontrado' });
        res.json({ message: 'Cambio dado de baja correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};