const db = require('../config/db');

const Suspensiones = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM delegacion_suspensiones');
        return rows;
    },
    getById: async (id_suspension) => {
        const [rows] = await db.query('SELECT * FROM delegacion_suspensiones WHERE id_suspension = ?', [id_suspension]);
        return rows[0];
    },
    create: async ({ id_chofer, motivo, fecha_inicio, fecha_fin, created_at, activo }) => {
        const [result] = await db.query(
            'INSERT INTO delegacion_suspensiones (id_chofer, motivo, fecha_inicio, fecha_fin, created_at, activo) VALUES (?, ?, ?, ?, ?, ?)',
            [id_chofer, motivo, fecha_inicio, fecha_fin, created_at, activo]
        );
        return result.insertId;
    },
    update: async (id_suspension, { id_chofer, motivo, fecha_inicio, fecha_fin, created_at, activo }) => {
        const [result] = await db.query(
            'UPDATE delegacion_suspensiones SET id_chofer = ?, motivo = ?, fecha_inicio = ?, fecha_fin = ?, created_at = ?, activo = ? WHERE id_suspension = ?',
            [id_chofer, motivo, fecha_inicio, fecha_fin, created_at, activo, id_suspension]
        );
        return result.affectedRows > 0;
    },
    delete: async (id_suspension) => {
        const [result] = await db.query('UPDATE delegacion_suspensiones SET activo = 0 WHERE id_suspension = ?', [id_suspension]);
        return result.affectedRows > 0;
    }
};

module.exports = Suspensiones;