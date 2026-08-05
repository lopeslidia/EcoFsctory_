const db = require("../../config/database");

// Buscar todas produções
const getAll = (callback) => {

    db.query(
        "SELECT * FROM producoes",
        callback
    );

};


// Buscar produção por ID
const getById = (id, callback) => {

    db.query(
        "SELECT * FROM producoes WHERE id_producao = ?",
        [id],
        callback
    );

};


// Criar produção
const create = (production, callback) => {

    const {
        id_maquina,
        quantidade,
        turno,
        data_producao
    } = production;


    db.query(
        `
        INSERT INTO producoes
        (
            id_maquina,
            quantidade,
            turno,
            data_producao
        )

        VALUES (?, ?, ?, ?)
        `,
        [
            id_maquina,
            quantidade,
            turno,
            data_producao
        ],
        callback
    );

};


// Atualizar produção
const update = (id, production, callback) => {

    const {
        id_maquina,
        quantidade,
        turno,
        data_producao
    } = production;


    db.query(
        `
        UPDATE producoes

        SET 
        id_maquina=?,
        quantidade=?,
        turno=?,
        data_producao=?

        WHERE id_producao=?
        `,
        [
            id_maquina,
            quantidade,
            turno,
            data_producao,
            id
        ],
        callback
    );

};


// Deletar produção
const remove = (id, callback) => {

    db.query(
        "DELETE FROM producoes WHERE id_producao=?",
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