const Coche = require('../models/Coche');

exports.getAllCoches = async (req, res) => {
    try {
        const coches = await Coche.getAll();
        res.json(coches);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getCocheById = async (req, res) => {
    try {
        const coche = await Coche.getById(req.params.id);
        if (!coche) return res.status(404).json({ message: 'Coche no encontrado' });
        res.json(coche);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createCoche = async (req, res) => {
    try {
        const insertId = await Coche.create(req.body);
        res.status(201).json({ message: 'Coche creado correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCoche = async (req, res) => {
    try {
        const updated = await Coche.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Coche no encontrado o sin cambios' });
        res.json({ message: 'Coche actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteCoche = async (req, res) => {
    try {
        const deleted = await Coche.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Coche no encontrado' });
        res.json({ message: 'Coche dado de baja correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};