const productionModel = require("../models/productionModel");


// GET todas
exports.getProductions = (req, res)=>{

    productionModel.getAll((err, results)=>{

        if(err){

            return res.status(500).json(err);

        }


        res.json(results);

    });

};



// GET por ID
exports.getProductionById = (req,res)=>{

    const id = req.params.id;


    productionModel.getById(id,(err,result)=>{


        if(err){

            return res.status(500).json(err);

        }


        if(result.length === 0){

            return res.status(404)
            .json({
                mensagem:"Produção não encontrada"
            });

        }


        res.json(result[0]);

    });

};




// POST
exports.createProduction=(req,res)=>{


    const production=req.body;


    productionModel.create(
        production,
        (err,result)=>{


        if(err){

            return res.status(500).json(err);

        }


        res.status(201).json({

            mensagem:"Produção criada com sucesso",
            id:result.insertId

        });


    });


};




// PUT
exports.updateProduction=(req,res)=>{


    const id=req.params.id;


    productionModel.update(
        id,
        req.body,
        (err)=>{


        if(err){

            return res.status(500).json(err);

        }


        res.json({

            mensagem:"Produção atualizada"

        });


    });


};




// DELETE
exports.deleteProduction=(req,res)=>{


    const id=req.params.id;


    productionModel.remove(
        id,
        (err)=>{


        if(err){

            return res.status(500).json(err);

        }


        res.json({

            mensagem:"Produção removida"

        });


    });


};