import { 
  useState, 
  useContext, 
  useEffect 
} from "react";


import { 
  EcoFactoryContext 
} from "../../context/EcoFactoryContext";


import "./productionForm.css";



function ProductionForm() {



  const {

    addProduction,

    editProduction,

    editingProduction,

    setEditingProduction,

    machines


  } = useContext(EcoFactoryContext);







  const initialForm = {


    id_maquina: "",

    quantidade: "",

    turno: "Manhã",

    data_producao: ""


  };





  const [formData, setFormData] = useState(
    initialForm
  );









  useEffect(()=>{


    if(editingProduction){


      setFormData({


        id_maquina:
          editingProduction.id_maquina,


        quantidade:
          editingProduction.quantidade,


        turno:
          editingProduction.turno,


        data_producao:
          editingProduction.data_producao
            ?.split("T")[0]


      });


    }


  },[editingProduction]);









  function handleChange(e){


    setFormData({


      ...formData,


      [e.target.name]: e.target.value


    });


  }









  async function handleSubmit(){



    if(


      !formData.id_maquina ||


      !formData.quantidade ||


      !formData.data_producao


    ){


      alert(
        "Preencha todos os campos."
      );


      return;


    }







    if(editingProduction){



      await editProduction({


        ...formData,


        id_producao:
          editingProduction.id_producao


      });



    }else{



      await addProduction(formData);



    }







    clearForm();



  }









  function clearForm(){



    setFormData(initialForm);


    setEditingProduction(null);



  }









  return (


    <div className="production-form">





      <h2>


        {

          editingProduction

          ?

          "Editar Produção"

          :

          "Registrar Produção"

        }


      </h2>









      <div className="form-group">


        <label>

          Máquina

        </label>




        <select


          name="id_maquina"


          value={formData.id_maquina}


          onChange={handleChange}


        >



          <option value="">


            Selecione


          </option>





          {


            machines.map((maq)=>(



              <option


                key={maq.id_maquina}


                value={maq.id_maquina}


              >


                {maq.nome}


              </option>



            ))


          }



        </select>


      </div>









      <div className="form-group">


        <label>


          Quantidade Produzida


        </label>




        <input


          type="number"


          name="quantidade"


          placeholder="Ex: 250"


          value={formData.quantidade}


          onChange={handleChange}


        />


      </div>









      <div className="form-group">


        <label>


          Turno


        </label>




        <select


          name="turno"


          value={formData.turno}


          onChange={handleChange}


        >



          <option>


            Manhã


          </option>




          <option>


            Tarde


          </option>




          <option>


            Noite


          </option>



        </select>



      </div>









      <div className="form-group">


        <label>


          Data


        </label>





        <input


          type="date"


          name="data_producao"


          value={formData.data_producao}


          onChange={handleChange}


        />



      </div>









      <button onClick={handleSubmit}>


        {


          editingProduction

          ?

          "Salvar Alterações"

          :

          "Registrar Produção"


        }


      </button>









      {


        editingProduction && (



          <button


            className="cancel"


            onClick={clearForm}


          >


            Cancelar


          </button>



        )


      }







    </div>


  );


}



export default ProductionForm;