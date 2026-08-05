const db = require("../../config/database");

// Listar todas
const getAll = (callback) => {
    db.query("SELECT * FROM maquinas", callback);
};

// Buscar por ID
const getById = (id, callback) => {
    db.query(
        "SELECT * FROM maquinas WHERE id_maquina = ?",
        [id],
        callback
    );
};

// Criar
const create = (machine, callback) => {
    const { nome, modelo, status, setor } = machine;

    db.query(
        "INSERT INTO maquinas (nome, modelo, status, setor) VALUES (?, ?, ?, ?)",
        [nome, modelo, status, setor],
        callback
    );
};

// Atualizar
const update = (id, machine, callback) => {
    const { nome, modelo, status, setor } = machine;

    db.query(
        `UPDATE maquinas
         SET nome = ?, modelo = ?, status = ?, setor = ?
         WHERE id_maquina = ?`,
        [nome, modelo, status, setor, id],
        callback
    );
};

// Deletar
const remove = (id, callback) => {
    db.query(
        "DELETE FROM maquinas WHERE id_maquina = ?",
        [id],
        callback
    );
};

module.exports = {
    getAll,
    getById,
    create,
    update,
    remove
};