const db = require('../config/db');

const Coches = {
    getAll: async () => {
        const [rows] = await db.query('SELECT * FROM delegacion_unidades');
        return rows;
    }, 
    getById: async (id_coche) => {
        const [rows] = await db.query('SELECT * FROM delegacion_unidades WHERE id_coche = ?', [id_coche]);
        return rows[0];
    },
    create: async ({patente, modelo, año, estado, mecanica, created_at}) => {
        const [result] = await db.query(
            'INSERT INTO delegacion_unidades (patente, modelo, año, estado, mecanica, created_at) VALUES (?, ?, ?, ?, ?, ?)',
            [patente, modelo, año, estado, mecanica, created_at]
        );
        return result.insertId; 
    },
    update: async (id_coche, {id_coche, id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at}) => {
        const [result] = await db.query(
            'UPDATE delegacion_unidades SET id_coche = ?, id_chofer = ?, tipo_cambio = ?, fecha_original = ?, fecha_solicitada = ?, motivo = ?, estado = ?, created_at = ? WHEREid_coche = ?',
            [id_coche, id_chofer, tipo_cambio, fecha_original, fecha_solicitada, motivo, estado, created_at, id_coche]
        );
        return result.affectedRows > 0; 
    },
    delete: async (id_coche) => {
        const [result] = await db.query('UPDATE delegacion_unidades SET estado = 0 WHERE id_coche = ?', [id_coche]);
        return result.affectedRows > 0;
    },
}