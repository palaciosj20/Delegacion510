const Vacaciones = require('../models/Vacaciones');

exports.getAllVacaciones = async (req, res) => {
    try {
        const vacaciones = await Vacaciones.getAll();
        res.json(vacaciones);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getVacacionById = async (req, res) => {
    try {
        const vacacion = await Vacaciones.getById(req.params.id);
        if (!vacacion) return res.status(404).json({ message: 'Registro de vacaciones no encontrado' });
        res.json(vacacion);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createVacacion = async (req, res) => {
    try {
        const insertId = await Vacaciones.create(req.body);
        res.status(201).json({ message: 'Vacaciones registradas correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateVacacion = async (req, res) => {
    try {
        const updated = await Vacaciones.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Registro no encontrado o sin cambios' });
        res.json({ message: 'Vacaciones actualizadas correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteVacacion = async (req, res) => {
    try {
        const deleted = await Vacaciones.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Registro de vacaciones no encontrado' });
        res.json({ message: 'Vacaciones dadas de baja correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};