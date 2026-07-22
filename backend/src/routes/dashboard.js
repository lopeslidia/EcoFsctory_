const express = require("express");

const router = express.Router();

router.get("/", (req, res) => {

    res.json({

        maquinas:18,

        producao:2450,

        energia:325,

        ocorrencias:3

    });

});

module.exports = router;