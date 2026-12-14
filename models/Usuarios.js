const db = require('../config/db');

const Usuarios = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM delegacion_usuarios');
        return rows;
    },
    getById: async (id_usuario) => {
        const [rows] = await db.query('SELECT * FROM delegacion_usuarios WHERE id_usuario = ?', [id_usuario]);
        return rows[0];
    },
    create: async ({ nombre, apellido, email, password, rol, activo }) => {
        const [result] = await db.query(
            'INSERT INTO delegacion_usuarios (nombre, apellido, email, password, rol, activo) VALUES (?, ?, ?, ?, ?, ?)',
            [nombre, apellido, email, password, rol, activo]
        );
        return result.insertId;
    },
    update: async (id_usuario, { nombre, apellido, email, password, rol, activo }) => {
        if (password) {
            const [result] = await db.query(
                'UPDATE delegacion_usuarios SET nombre = ?, apellido = ?, email = ?, password = ?, rol = ?, activo = ? WHERE id_usuario = ?',
                [nombre, apellido, email, password, rol, activo, id_usuario]
            );
            return result.affectedRows > 0;
        } else {
            const [result] = await db.query(
                'UPDATE delegacion_usuarios SET nombre = ?, apellido = ?, email = ?, rol = ?, activo = ? WHERE id_usuario = ?',
                [nombre, apellido, email, rol, activo, id_usuario]
            );
            return result.affectedRows > 0;
        }
    },
    delete: async (id_usuario) => {
        const [result] = await db.query('DELETE FROM delegacion_usuarios WHERE id_usuario = ?', [id_usuario]);
        return result.affectedRows > 0;
    }
};

module.exports = Usuarios;