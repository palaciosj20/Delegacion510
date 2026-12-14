const Chofer = require('../models/Chofer');

exports.getAllChoferes = async (req, res) => {
    try {
        const choferes = await Chofer.getAll();
        res.json(choferes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getChoferById = async (req, res) => {
    try {
        const chofer = await Chofer.getById(req.params.id);
        if (!chofer) return res.status(404).json({ message: 'Chofer no encontrado' });
        res.json(chofer);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createChofer = async (req, res) => {
    try {
        const insertId = await Chofer.create(req.body);
        res.status(201).json({ message: 'Chofer creado correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateChofer = async (req, res) => {
    try {
        const updated = await Chofer.update(req.params.id, req.body);
        if (!updated) return res.status(404).json({ message: 'Chofer no encontrado o sin cambios' });
        res.json({ message: 'Chofer actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteChofer = async (req, res) => {
    try {
        const deleted = await Chofer.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Chofer no encontrado' });
        res.json({ message: 'Chofer eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.cambioCocheChofer = async (req, res) => {
    try {
        const { id_coche } = req.body;
        const updated = await Chofer.cambioCoche(req.params.id, id_coche);
        if (!updated) return res.status(404).json({ message: 'Chofer no encontrado' });
        res.json({ message: 'Coche asignado/actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};