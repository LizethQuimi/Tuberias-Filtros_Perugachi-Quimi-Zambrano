const Usuario = require('../models/Usuario');

const getAllUsuarios = async (req, res, next) => {
    try {
        const usuarios = await Usuario.findAll();
        res.json(usuarios);
    } catch (error) {
        next(error);
    }
};

const getUsuarioById = async (req, res, next) => {
    try {
        const usuario = await Usuario.findById(req.params.id);

        if (!usuario) {
            return res.status(404).json({ error: 'Usuario no encontrado' });
        }

        res.json(usuario);
    } catch (error) {
        next(error);
    }
};

const createUsuario = async (req, res, next) => {
    try {
        const nuevo = await Usuario.createUsuario(req.body);
        res.status(201).json(nuevo);
    } catch (error) {
        next(error);
    }
};

const updateUsuario = async (req, res, next) => {
    try {
        const result = await Usuario.updateUsuario(req.params.id, req.body);
        res.json(result);
    } catch (error) {
        next(error);
    }
};

const deleteUsuario = async (req, res, next) => {
    try {
        const result = await Usuario.deleteUsuario(req.params.id);
        res.json(result);
    } catch (error) {
        next(error);
    }
};

const getPrestamosByUsuario = async (req, res, next) => {
    try {
        const { id } = req.params;

        const usuario = await Usuario.findById(id);
        if (!usuario) {
            return res.status(404).json({
                error: 'Usuario no encontrado'
            });
        }

        const prestamos = await Usuario.getPrestamosByUsuarioId(id);
        res.json(prestamos);
    } catch (error) {
        next(error);
    }
};

module.exports = {
    getAllUsuarios,
    getUsuarioById,
    createUsuario,
    updateUsuario,
    deleteUsuario,
    getPrestamosByUsuario
};