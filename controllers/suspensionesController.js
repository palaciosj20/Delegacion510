const Suspensiones = require('../models/Suspensiones');

exports.getAllSuspensiones = async (req, res) => {
    try {
        const suspensiones = await Suspensiones.getAll();
        res.json(suspensiones);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getSuspensionById = async (req, res) => {
    try {
        const suspension = await Suspensiones.getById(req.params.id);
        if (!suspension) return res.status(404).json({ message: 'Suspensión no encontrada' });
        res.json(suspension);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createSuspension = async (req, res) => {
    try {
        const insertId = await Suspensiones.create(req.body);
        res.status(201).json({ message: 'Suspensión creada correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateSuspension = async (req, res) => {
    try {
        const updated = await Suspensiones.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Suspensión no encontrada o sin cambios' });
        res.json({ message: 'Suspensión actualizada correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteSuspension = async (req, res) => {
    try {
        const deleted = await Suspensiones.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Suspensión no encontrada' });
        res.json({ message: 'Suspensión dada de baja correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};