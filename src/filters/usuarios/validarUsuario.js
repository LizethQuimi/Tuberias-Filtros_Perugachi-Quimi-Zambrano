function validarUsuario(req, res, next) {
    const { nombre, apellido, correo, tipo_usuario } = req.body;
    
    // Validar campos obligatorios
    if (!nombre || !apellido || !correo || !tipo_usuario) {
        return res.status(400).json({
            error: 'Los campos nombre, apellido, correo y tipo_usuario son obligatorios'
        });
    }
    
    // Validar que nombre sea string no vacío
    if (typeof nombre !== 'string' || nombre.trim() === '') {
        return res.status(400).json({
            error: 'El nombre debe ser un texto no vacío'
        });
    }
    
    // Validar que apellido sea string no vacío
    if (typeof apellido !== 'string' || apellido.trim() === '') {
        return res.status(400).json({
            error: 'El apellido debe ser un texto no vacío'
        });
    }
    
    // Validar formato de correo
    const regexCorreo = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!regexCorreo.test(correo)) {
        return res.status(400).json({
            error: 'El correo electrónico no tiene un formato válido'
        });
    }
    
    // Validar que tipo_usuario sea un valor permitido
    const tiposPermitidos = ['alumno', 'profesor', 'administrador'];
    if (!tiposPermitidos.includes(tipo_usuario.toLowerCase())) {
        return res.status(400).json({
            error: `El tipo de usuario debe ser uno de: ${tiposPermitidos.join(', ')}`
        });
    }
    
    // Normalizar datos
    req.body.nombre = nombre.trim();
    req.body.apellido = apellido.trim();
    req.body.correo = correo.toLowerCase().trim();
    req.body.tipo_usuario = tipo_usuario.toLowerCase();
    
    next();
}

module.exports = validarUsuario;