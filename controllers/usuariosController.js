const bcrypt = require('bcrypt');
const Usuarios = require('../models/Usuarios');

const SALT_ROUNDS = 10;

exports.getAllUsuarios = async (req, res) => {
    try {
        const usuarios = await Usuarios.getAll();
        // Eliminamos el password de la respuesta por seguridad
        const usuariosSinPassword = usuarios.map(({ password, ...resto }) => resto);
        res.json(usuariosSinPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getUsuarioById = async (req, res) => {
    try {
        const usuario = await Usuarios.getById(req.params.id);
        if (!usuario) return res.status(404).json({ message: 'Usuario no encontrado' });
        
        const { password, ...usuarioSinPassword } = usuario;
        res.json(usuarioSinPassword);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.createUsuario = async (req, res) => {
    try {
        const { password, ...datosUsuario } = req.body;
        
        if (!password) {
            return res.status(400).json({ message: 'La contraseña es requerida' });
        }

        const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
        
        const insertId = await Usuarios.create({
            ...datosUsuario,
            password: hashedPassword
        });

        res.status(201).json({ message: 'Usuario creado correctamente', id: insertId });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateUsuario = async (req, res) => {
    try {
        const { password, ...datosUsuario } = req.body;
        let datosActualizar = { ...datosUsuario };

        // Si se envía una nueva contraseña, se vuelve a hashear
        if (password) {
            datosActualizar.password = await bcrypt.hash(password, SALT_ROUNDS);
        }

        const updated = await Usuarios.update(req.params.id, datosActualizar);
        if (!updated) return res.status(404).json({ message: 'Usuario no encontrado o sin cambios' });
        
        res.json({ message: 'Usuario actualizado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.deleteUsuario = async (req, res) => {
    try {
        const deleted = await Usuarios.delete(req.params.id);
        if (!deleted) return res.status(404).json({ message: 'Usuario no encontrado' });
        res.json({ message: 'Usuario eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};