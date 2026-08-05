const express = require("express");
const cors = require("cors");

const machineRoutes = require("./machine/routes/machineRoutes");
const dashboardRoutes = require("./machine/routes/dashboard");
const productionRoutes = require("./producao/routes/productionRoutes");
const occurrenceRoutes = require("./ocorrencias/routes/occurrenceRoutes");


const app = express();


app.use(cors());
app.use(express.json());


app.get("/", (req, res) => {
    res.json({
        mensagem: "API EcoFactory funcionando!"
    });
});


// Rotas
app.use("/machines", machineRoutes);

app.use("/dashboard", dashboardRoutes);

app.use("/productions", productionRoutes);

app.use("/occurrences", occurrenceRoutes);


module.exports = app;