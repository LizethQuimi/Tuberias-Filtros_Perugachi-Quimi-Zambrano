function validarPrestamo(req, res, next) {
    const { usuario_id, libro_id, fecha_prestamo, fecha_devolucion_prevista, fecha_devolucion_real } = req.body;
    
    // Validar campos obligatorios
    if (!usuario_id || !libro_id || !fecha_prestamo || !fecha_devolucion_prevista) {
        return res.status(400).json({
            error: 'Los campos usuario_id, libro_id, fecha_prestamo y fecha_devolucion_prevista son obligatorios'
        });
    }
    
    // Validar que usuario_id sea un número válido
    const id_usuario = parseInt(usuario_id);
    if (isNaN(id_usuario) || id_usuario < 1) {
        return res.status(400).json({
            error: 'El usuario_id debe ser un número positivo'
        });
    }
    
    // Validar que libro_id sea un número válido
    const id_libro = parseInt(libro_id);
    if (isNaN(id_libro) || id_libro < 1) {
        return res.status(400).json({
            error: 'El libro_id debe ser un número positivo'
        });
    }
    
    // Validar fechas
    const fechaPrestamo = new Date(fecha_prestamo);
    if (isNaN(fechaPrestamo.getTime())) {
        return res.status(400).json({
            error: 'La fecha_prestamo no es una fecha válida'
        });
    }
    
    const fechaDevolucionPrevista = new Date(fecha_devolucion_prevista);
    if (isNaN(fechaDevolucionPrevista.getTime())) {
        return res.status(400).json({
            error: 'La fecha_devolucion_prevista no es una fecha válida'
        });
    }
    
    // Validar que la fecha de devolución prevista sea posterior a la de préstamo
    if (fechaDevolucionPrevista <= fechaPrestamo) {
        return res.status(400).json({
            error: 'La fecha de devolución prevista debe ser posterior a la fecha de préstamo'
        });
    }
    
    // Validar fecha_devolucion_real si se proporciona
    if (fecha_devolucion_real) {
        const fechaDevolucionReal = new Date(fecha_devolucion_real);
        if (isNaN(fechaDevolucionReal.getTime())) {
            return res.status(400).json({
                error: 'La fecha_devolucion_real no es una fecha válida'
            });
        }
        
        // La fecha de devolución real debe ser posterior o igual a la de préstamo
        if (fechaDevolucionReal < fechaPrestamo) {
            return res.status(400).json({
                error: 'La fecha de devolución real debe ser posterior o igual a la fecha de préstamo'
            });
        }
    }
    
    // Normalizar datos
    req.body.usuario_id = id_usuario;
    req.body.libro_id = id_libro;
    req.body.fecha_prestamo = fechaPrestamo.toISOString().split('T')[0];
    req.body.fecha_devolucion_prevista = fechaDevolucionPrevista.toISOString().split('T')[0];
    if (fecha_devolucion_real) {
        req.body.fecha_devolucion_real = new Date(fecha_devolucion_real).toISOString().split('T')[0];
    }
    
    next();
}

module.exports = validarPrestamo;