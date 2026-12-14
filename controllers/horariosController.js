const Horarios = require('../models/Horarios');

exports.getAllHorarios = async (req, res) => {
    try {
        const horarios = await Horarios.getAll();
        res.json(horarios);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getHorarioById = async (req, res) => {
    try {
        const horario = await Horarios.getById(req.params.id);
        if (!horario) return res.status(404).json({ message: 'Horario no encontrado' });
        res.json(horario);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createHorario = async (req, res) => {
    try {
        const insertId = await Horarios.create(req.body);
        res.status(201).json({ message: 'Horario creado correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateHorario = async (req, res) => {
    try {
        const updated = await Horarios.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Horario no encontrado o sin cambios' });
        res.json({ message: 'Horario actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteHorario = async (req, res) => {
    try {
        const deleted = await Horarios.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Horario no encontrado' });
        res.json({ message: 'Horario dado de baja correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};