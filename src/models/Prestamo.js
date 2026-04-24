const db = require('../config/db');

const Prestamo = {
    findAll: async () => {
        const [rows] = await db.query(`
            SELECT
                p.id,
                p.usuario_id,
                p.libro_id,
                p.fecha_prestamo,
                p.fecha_devolucion_prevista,
                p.fecha_devolucion_real,
                u.nombre AS usuario_nombre,
                u.apellido AS usuario_apellido,
                l.titulo AS libro_titulo
            FROM prestamo p
            JOIN usuario u ON p.usuario_id = u.id
            JOIN libro l ON p.libro_id = l.id
            ORDER BY p.id DESC
        `);
        return rows;
    },

    findById: async (id) => {
        const [rows] = await db.query(`
            SELECT
                p.id,
                p.usuario_id,
                p.libro_id,
                p.fecha_prestamo,
                p.fecha_devolucion_prevista,
                p.fecha_devolucion_real,
                u.nombre AS usuario_nombre,
                u.apellido AS usuario_apellido,
                l.titulo AS libro_titulo
            FROM prestamo p
            JOIN usuario u ON p.usuario_id = u.id
            JOIN libro l ON p.libro_id = l.id
            WHERE p.id = ?
        `, [id]);

        return rows[0];
    },

    createPrestamo: async ({ usuario_id, libro_id, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real }) => {
        const [result] = await db.query(
            'INSERT INTO prestamo (usuario_id, libro_id, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real) VALUES (?, ?, ?, ?, ?)',
            [usuario_id, libro_id, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real]
        );

        return { id: result.insertId, message: 'Prestamo creado' };
    },

    updatePrestamo: async (id, { usuario_id, libro_id, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real }) => {
        await db.query(
            'UPDATE prestamo SET usuario_id = ?, libro_id = ?, fecha_prestamo = ?, fecha_devolucion_prevista = ?, fecha_devolucion_real = ? WHERE id = ?',
            [usuario_id, libro_id, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real, id]
        );

        return { message: 'Prestamo actualizado correctamente' };
    },

    existePrestamoActivoPorLibro: async (libroId, excluirPrestamoId = null) => {
    let query = `
        SELECT id
        FROM prestamo
        WHERE libro_id = ?
          AND fecha_devolucion_real IS NULL
    `;
    const params = [libroId];

    if (excluirPrestamoId) {
        query += ' AND id <> ?';
        params.push(excluirPrestamoId);
    }

    const [rows] = await db.query(query, params);
    return rows.length > 0;
    },

    deletePrestamo: async (id) => {
        await db.query('DELETE FROM prestamo WHERE id = ?', [id]);
        return { message: 'Prestamo eliminado exitosamente' };
    }
};

module.exports = Prestamo;