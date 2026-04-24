const Prestamo = require('../../models/Prestamo');

async function verificarDisponibilidadLibro(req, res, next) {
    try {
        const { libro_id } = req.body;
        const prestamoIdActual = req.params.id ? parseInt(req.params.id, 10) : null;

        const ocupado = await Prestamo.existePrestamoActivoPorLibro(libro_id, prestamoIdActual);

        if (ocupado) {
            return res.status(409).json({
                error: 'El libro ya tiene un préstamo activo'
            });
        }

        next();
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

module.exports = verificarDisponibilidadLibro;