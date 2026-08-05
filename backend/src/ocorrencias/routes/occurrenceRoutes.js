const express = require("express");

const router = express.Router();


const occurrenceController = require("../controllers/occurrenceController");


// Listar todas ocorrências
router.get(
    "/",
    occurrenceController.getOccurrences
);


// Buscar ocorrência por ID
router.get(
    "/:id",
    occurrenceController.getOccurrenceById
);


// Criar ocorrência
router.post(
    "/",
    occurrenceController.createOccurrence
);


// Atualizar ocorrência
router.put(
    "/:id",
    occurrenceController.updateOccurrence
);


// Deletar ocorrência
router.delete(
    "/:id",
    occurrenceController.deleteOccurrence
);



module.exports = router;