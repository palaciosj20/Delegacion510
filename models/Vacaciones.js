const db = require('../config/db');

const Vacaciones = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM delegacion_vacaciones');
        return rows;
    },
    getById: async (id_vacacion) => {
        const [rows] = await db.query('SELECT * FROM delegacion_vacaciones WHERE id_vacacion = ?', [id_vacacion]);
        return rows[0];
    },
    create: async ({ id_chofer, dias_totales, dias_tomados, dias_restantes, fecha_inicio, fecha_fin, created_at, activo }) => {
        const [result] = await db.query(
            'INSERT INTO delegacion_vacaciones (id_chofer, dias_totales, dias_tomados, dias_restantes, fecha_inicio, fecha_fin, created_at, activo) VALUES (?, ?, ?, ?, ?, ?, ?, ?)',
            [id_chofer, dias_totales, dias_tomados, dias_restantes, fecha_inicio, fecha_fin, created_at, activo]
        );
        return result.insertId; 
    },
    update: async (id, { id_vacacion, id_chofer, dias_totales, dias_tomados, dias_restantes, fecha_inicio, fecha_fin, created_at, activo }) => {
        const [result] = await db.query(
            'UPDATE delegacion_vacaciones SET id_vacacion = ?, id_chofer = ?, dias_totales = ?, dias_tomados = ?, dias_restantes = ?, fecha_inicio = ?, fecha_fin = ?, created_at = ?, activo = ? WHERE id_vacacion = ?',
            [id_vacacion, id_chofer, dias_totales, dias_tomados, dias_restantes, fecha_inicio, fecha_fin, created_at, activo, id]
        );
        return result.affectedRows > 0; 
    },
    delete: async (id_vacacion) => {
        const [result] = await db.query('UPDATE delegacion_vacaciones SET activo = 0 WHERE id_vacacion = ?', [id_vacacion]);
        return result.affectedRows > 0;
    }
}

module.exports = Vacaciones;