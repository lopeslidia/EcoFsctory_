import { useState, useContext, useEffect } from "react";
import { EcoFactoryContext } from "../../context/EcoFactoryContext";
import "./machineForm.css";

function MachineForm() {

  const {
    addMachine,
    editMachine,
    editingMachine,
    setEditingMachine,
  } = useContext(EcoFactoryContext);


  const [formData, setFormData] = useState({
    nome: "",
    modelo: "",
    status: "Ativa",
  });


  useEffect(() => {

    if (editingMachine) {

      setFormData({
        ...editingMachine
      });

    }

  }, [editingMachine]);


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };


  const handleSubmit = () => {

    if (!formData.nome || !formData.modelo) {

      alert("Preencha todos os campos.");

      return;
    }


    if (editingMachine) {

      editMachine(formData);

      setEditingMachine(null);

    } else {

      addMachine(formData);

    }


    setFormData({
      nome: "",
      modelo: "",
      status: "Ativa",
    });

  };


  const cancelEdit = () => {

    setEditingMachine(null);

    setFormData({
      nome: "",
      modelo: "",
      status: "Ativa",
    });

  };


  return (

    <div className="machine-form">


      <h2>
        {editingMachine
          ? "Editar Máquina"
          : "Cadastro de Máquinas"}
      </h2>


      <div className="form-group">

        <label>Nome da Máquina</label>

        <input
          type="text"
          name="nome"
          placeholder="Ex: CNC 01"
          value={formData.nome}
          onChange={handleChange}
        />

      </div>


      <div className="form-group">

        <label>Modelo</label>

        <input
          type="text"
          name="modelo"
          placeholder="Ex: Fanuc M-20iA"
          value={formData.modelo}
          onChange={handleChange}
        />

      </div>


      <div className="form-group">

        <label>Status</label>

        <select
          name="status"
          value={formData.status}
          onChange={handleChange}
        >

          <option>Ativa</option>
          <option>Manutenção</option>
          <option>Inativa</option>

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