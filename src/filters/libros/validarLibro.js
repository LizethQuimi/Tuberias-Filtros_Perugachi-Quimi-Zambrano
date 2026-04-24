function validarLibro(req, res, next) {
    const { titulo, isbn, anio_publicacion, edicion, autor_id } = req.body;
    
    // Validar campos obligatorios
    if (!titulo || !isbn || !anio_publicacion || !edicion || !autor_id) {
        return res.status(400).json({
            error: 'Los campos titulo, isbn, anio_publicacion, edicion y autor_id son obligatorios'
        });
    }
    
    // Validar que titulo sea string
    if (typeof titulo !== 'string' || titulo.trim() === '') {
        return res.status(400).json({
            error: 'El titulo debe ser un texto no vacío'
        });
    }
    
    // Validar que isbn sea válido (formato básico)
    if (!/^[\d-]{10,17}$/.test(isbn)) {
        return res.status(400).json({
            error: 'El ISBN debe tener entre 10 y 17 caracteres (números y guiones)'
        });
    }
    
    // Validar que anio_publicacion sea un número válido
    const anio = parseInt(anio_publicacion);
    if (isNaN(anio) || anio < 1000 || anio > new Date().getFullYear()) {
        return res.status(400).json({
            error: `El año de publicación debe estar entre 1000 y ${new Date().getFullYear()}`
        });
    }
    
    // Validar que edicion sea un número válido
    const ed = parseInt(edicion);
    if (isNaN(ed) || ed < 1) {
        return res.status(400).json({
            error: 'La edición debe ser un número positivo'
        });
    }
    
    // Validar que autor_id sea un número
    const id_autor = parseInt(autor_id);
    if (isNaN(id_autor) || id_autor < 1) {
        return res.status(400).json({
            error: 'El autor_id debe ser un número positivo'
        });
    }
    
    // Normalizar datos
    req.body.titulo = titulo.trim();
    req.body.isbn = isbn.trim();
    req.body.anio_publicacion = anio;
    req.body.edicion = ed;
    req.body.autor_id = id_autor;
    
    next();
}

module.exports = validarLibro;