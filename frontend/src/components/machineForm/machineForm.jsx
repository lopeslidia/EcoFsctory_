import { 
  useState, 
  useContext, 
  useEffect 
} from "react";


import { EcoFactoryContext } from "../../context/EcoFactoryContext";

import "./machineForm.css";


function MachineForm() {

  const {

    addMachine,

    editMachine,

    editingMachine,

    setEditingMachine

  } = useContext(EcoFactoryContext);

  const initialForm = {

    nome: "",

    modelo: "",

    status: "Ativa",

    setor: "Produção"

  };

  const [formData, setFormData] = useState(
    initialForm
  );

  useEffect(()=>{

    if(editingMachine){


      setFormData({

        nome: editingMachine.nome || "",

        modelo: editingMachine.modelo || "",

        status: editingMachine.status || "Ativa",

        setor: editingMachine.setor || "Produção",


      });


    }

  },[editingMachine]);

  function handleChange(e){

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  }


  async function handleSubmit(){

    if(
      !formData.nome ||
      !formData.modelo
    ){

      alert(
        "Preencha todos os campos."
      );

      return;

    }

    if(editingMachine){

      editMachine({

        ...editingMachine,

        ...formData

      });

      setEditingMachine(null);

    }else{

      addMachine(formData);

    }

    setFormData(initialForm);

  }

  function cancelEdit(){

    setEditingMachine(null);

    setFormData(initialForm);

  }

  return (


    <div className="machine-form">


      <h2>

        {editingMachine

        ? "Editar Máquina"

        : "Cadastro de Máquinas"}

      </h2>

      <div className="form-group">

        <label>

          Nome da Máquina

        </label>


        <input

          type="text"

          name="nome"

          placeholder="Ex: CNC 01"

          value={formData.nome}

          onChange={handleChange}

        />


      </div>

      <div className="form-group">

        <label>

          Modelo

        </label>

        <input

          type="text"

          name="modelo"

          placeholder="Ex: Fanuc M-20iA"

          value={formData.modelo}

          onChange={handleChange}

        />

      </div>


      <div className="form-group">


        <label>

          Status

        </label>

        <select

          name="status"

          value={formData.status}

          onChange={handleChange}

        >

          <option value="Ativa">

            Ativa

          </option>


          <option value="Manutenção">

            Manutenção

          </option>


          <option value="Inativa">

            Inativa

          </option>

        </select>

      </div>


      <div className="form-group">

        <label>

          Setor

        </label>


        <select

          name="setor"

          value={formData.setor}

          onChange={handleChange}

        >
          <option value="Produção">

            Produção

          </option>

          <option value="Logística">

            Logística

          </option>

          <option value="Manutenção">

            Manutenção

          </option>

        </select>


      </div>


      <button onClick={handleSubmit}>


        {editingMachine

        ? "Salvar Alterações"

        : "Cadastrar Máquina"}


      </button>


      {editingMachine && (

        <button

          className="cancel"

          onClick={cancelEdit}

        >

          Cancelar

        </button>


      )}


    </div>


  );


}


export default MachineForm;