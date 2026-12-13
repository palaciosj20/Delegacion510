const db = require('../config/db');

const Cambios = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM delegacion_cambios');
        return rows;
    },
    getById: async (id) => {
        const [rows] = await db.query('SELECT * FROM delegacion_cambios WHERE id = ?', [id]);
        return rows[0];
    },
    create: async ({id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at, activo }) => {
        const [result] = await db.query(
            'INSERT INTO delegacion_cambios (id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at, activo) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at, activo]
        );
        return result.insertId; 
    },
    update: async (id, { id_cambio, id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at, activo }) => {
        const [result] = await db.query(
            'UPDATE delegacion_cambios SET id_cambio = ?, id_chofer = ?, tipo_cambio = ?, fecha_original = ?, fecha_solicitada = ?, motivo = ?, estado = ?, created_at = ?, activo = ? WHERE id = ?',
            [id_cambio, id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at, activo, id]
        );
        return result.affectedRows > 0; 
    },
    delete: async (id) => {
        const [result] = await db.query('UPDATE delegacion_cambios SET activo = 0 WHERE id = ?', [id]);
        return result.affectedRows > 0;
    }
}

module.exports = Cambios;