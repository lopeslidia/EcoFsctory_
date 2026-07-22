require("dotenv").config();

const app = require("./app");

app.use("/dashboard", require("./routes/dashboard"));

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Servidor rodando na porta ${PORT}`);
});