const machineModel = require("../models/machineModel");

// GET /machines
const getMachines = (req, res) => {
    machineModel.getAll((err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Erro ao buscar máquinas"
            });
        }

        res.json({
            success: true,
            data: results
        });
    });
};

// GET /machines/:id
const getMachineById = (req, res) => {
    const { id } = req.params;

    machineModel.getById(id, (err, results) => {
        if (err) {
            return res.status(500).json({
                success: false,
                message: "Erro ao buscar máquina"
            });
        }

        if (results.length === 0) {
            return res.status(404).json({
                success: false,
                message: "Máquina não encontrada"
            });
        }

        res.json({
            success: true,
            data: results[0]
        });
    });
};

// POST /machines
const createMachine = (req, res) => {
    const { nome, modelo, status, setor } = req.body;

    if (!nome || !setor) {
        return res.status(400).json({
            success: false,
            message: "Nome e setor são obrigatórios"
        });
    }

    machineModel.create(
        { nome, modelo, status, setor },
        (err, result) => {
            if (err) {
                return res.status(500).json({
                    success: false,
                    message: "Erro ao criar máquina"
                });
            }

            res.status(201).json({
                success: true,
                message: "Máquina criada com sucesso",
                id: result.insertId
            });
        }
    );
};

// PUT /machines/:id
const updateMachine = (req, res) => {
    const { id } = req.params;

    machineModel.update(id, req.body, (err, result) => {
    if (err) {
        return res.status(500).json({
            success: false,
            message: "Erro ao atualizar máquina"
        });
    }

    if (result.affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Máquina não encontrada"
        });
    }

    res.json({
        success: true,
        message: "Máquina atualizada com sucesso"
    });
});
};

// DELETE /machines/:id
const deleteMachine = (req, res) => {
    const { id } = req.params;

    machineModel.remove(id, (err, result) => {
    if (err) {
        return res.status(500).json({
            success: false,
            message: "Erro ao remover máquina"
        });
    }

    if (result.affectedRows === 0) {
        return res.status(404).json({
            success: false,
            message: "Máquina não encontrada"
        });
    }

    res.json({
        success: true,
        message: "Máquina removida com sucesso"
    });
});
};

module.exports = {
    getMachines,
    getMachineById,
    createMachine,
    updateMachine,
    deleteMachine
};