const occurrenceModel = require("../models/occurrenceModel");


// GET todas ocorrências
exports.getOccurrences = (req, res) => {

    occurrenceModel.getAll((err, results) => {

        if (err) {
            return res.status(500).json(err);
        }


        res.json(results);

    });

};



// GET ocorrência por ID
exports.getOccurrenceById = (req, res) => {

    const id = req.params.id;


    occurrenceModel.getById(id, (err, result) => {

        if (err) {
            return res.status(500).json(err);
        }


        if (result.length === 0) {

            return res.status(404).json({
                mensagem: "Ocorrência não encontrada"
            });

        }


        res.json(result[0]);

    });

};



// POST criar ocorrência
exports.createOccurrence = (req, res) => {

    const occurrence = req.body;


    occurrenceModel.create(
        occurrence,
        (err, result) => {


            if (err) {
                return res.status(500).json(err);
            }


            res.status(201).json({

                mensagem: "Ocorrência criada com sucesso",
                id: result.insertId

            });


        }
    );

};



// PUT atualizar ocorrência
exports.updateOccurrence = (req, res) => {

    const id = req.params.id;


    occurrenceModel.update(
        id,
        req.body,
        (err) => {


            if (err) {
                return res.status(500).json(err);
            }


            res.json({

                mensagem: "Ocorrência atualizada"

            });


        }
    );

};



// DELETE remover ocorrência
exports.deleteOccurrence = (req, res) => {

    const id = req.params.id;


    occurrenceModel.remove(
        id,
        (err) => {


            if (err) {
                return res.status(500).json(err);
            }


            res.json({

                mensagem: "Ocorrência removida"

            });


        }
    );

};