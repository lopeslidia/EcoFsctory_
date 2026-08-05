const db = require("../../config/database");

const getDashboard = (callback) => {

    const sql = `
        SELECT
            (SELECT COUNT(*) FROM maquinas) AS totalMaquinas,
            (SELECT COUNT(*) FROM maquinas WHERE status = 'Ativa') AS maquinasAtivas,
            (SELECT COUNT(*) FROM maquinas WHERE status = 'Manutenção') AS maquinasManutencao,
            (SELECT COUNT(*) FROM producoes) AS totalProducoes,
            (SELECT IFNULL(SUM(quantidade),0) FROM producoes) AS producaoTotal,
            (SELECT COUNT(*) FROM ocorrencias WHERE status = 'Aberta') AS ocorrenciasAbertas,
            (SELECT COUNT(*) FROM ocorrencias WHERE status = 'Resolvida') AS ocorrenciasResolvidas
    `;

    db.query(sql, callback);

};

module.exports = {
    getDashboard
};