const db = require("../../config/database");


// Buscar todas ocorrências
const getAll = (callback) => {

    db.query(
        "SELECT * FROM ocorrencias",
        callback
    );

};


// Buscar ocorrência por ID
const getById = (id, callback) => {

    db.query(
        "SELECT * FROM ocorrencias WHERE id_ocorrencia = ?",
        [id],
        callback
    );

};


// Criar ocorrência
const create = (occurrence, callback) => {

    const {
        id_maquina,
        titulo,
        setor,
        prioridade,
        descricao,
        status,
        data_ocorrencia
    } = occurrence;


    db.query(
        `
        INSERT INTO ocorrencias
        (
            id_maquina,
            titulo,
            setor,
            prioridade,
            descricao,
            status,
            data_ocorrencia
        )

        VALUES (?, ?, ?, ?, ?, ?, ?)
        `,
        [
            id_maquina,
            titulo,
            setor,
            prioridade,
            descricao,
            status,
            data_ocorrencia
        ],
        callback
    );

};


// Atualizar ocorrência
const update = (id, occurrence, callback) => {

    const {
        id_maquina,
        titulo,
        setor,
        prioridade,
        descricao,
        status,
        data_ocorrencia
    } = occurrence;


    db.query(
        `
        UPDATE ocorrencias

        SET
        id_maquina=?,
        titulo=?,
        setor=?,
        prioridade=?,
        descricao=?,
        status=?,
        data_ocorrencia=?

        WHERE id_ocorrencia=?
        `,
        [
            id_maquina,
            titulo,
            setor,
            prioridade,
            descricao,
            status,
            data_ocorrencia,
            id
        ],
        callback
    );

};


// Remover ocorrência
const remove = (id, callback) => {

    db.query(
        "DELETE FROM ocorrencias WHERE id_ocorrencia=?",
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