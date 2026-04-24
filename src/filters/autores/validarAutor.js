function validarAutor(req, res, next) {
    const {
        nombre,
        apellido,
        fecha_nacimiento,
        nacionalidad,
        correo_electronico
    } = req.body;

    if (!nombre || !apellido) {
        return res.status(400).json({
            error: 'Los campos nombre y apellido son obligatorios'
        });
    }

    // Validación básica de correo 
    if (correo_electronico) {
        const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!regexCorreo.test(correo_electronico)) {
            return res.status(400).json({
                error: 'El correo electrónico no tiene un formato válido'
            });
        }
    }

    if (fecha_nacimiento) {
        const fecha = new Date(fecha_nacimiento);
        if (Number.isNaN(fecha.getTime())) {
            return res.status(400).json({
                error: 'La fecha_nacimiento no es válida'
            });
        }
    }

    
    req.body.nombre = String(nombre).trim();
    req.body.apellido = String(apellido).trim();

    if (nacionalidad !== undefined && nacionalidad !== null) {
        req.body.nacionalidad = String(nacionalidad).trim();
    }

    if (correo_electronico !== undefined && correo_electronico !== null) {
        req.body.correo_electronico = String(correo_electronico).trim().toLowerCase();
    }

    next();
}

module.exports = validarAutor;