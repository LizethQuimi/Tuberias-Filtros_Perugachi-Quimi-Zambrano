const Autor = require('../models/Autor');

const getAllAutores = async (req, res, next) => {
    try {
        const autores = await Autor.findAll();
        res.json(autores);
    } catch (error) {
        next(error);
    }
}

const createAutor = async (req, res, next) => {
    try {
       const nuevoAutor = await Autor.createAutor(req.body);
       res.status(201).json(nuevoAutor);
    }
    catch (error) {
        next(error);
    }
}

const deleteAutor = async (req, res, next) => {
    try {
        const result = await Autor.deleteAutor(req.params.id);
        res.json(result);
    } catch (error) {
        next(error);
    }           
}

const updateAutor = async (req, res, next) => {
    try {
        const result = await Autor.updateAutor(req.params.id, req.body);
        res.json(result);
    } catch (error) {
        next(error);
    }
}

const getAutorById = async (req, res, next) => {
    try {
        const autor = await Autor.findById(req.params.id);
        res.json(autor);
    } catch (error) {
        next(error);
    }
}

const searchAutores = async (req, res, next) => {
    try {
        const { q } = req.query;
        
        if (!q) {
            return res.status(400).json({ 
                error: 'El parámetro de búsqueda "q" es obligatorio' 
            });
        }
        
        const autores = await Autor.searchByPartial(q);
        res.json(autores);
    } catch (error) {
        next(error);
    }
}

module.exports = {
    getAllAutores,
    createAutor,
    deleteAutor,
    updateAutor,
    getAutorById,
    searchAutores
};