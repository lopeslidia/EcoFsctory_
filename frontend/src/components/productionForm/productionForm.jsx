import { useState, useContext } from "react";
import { EcoFactoryContext } from "../../context/EcoFactoryContext";
import "./productionForm.css";

function ProductionForm() {

  const { addProduction } = useContext(EcoFactoryContext);

  const [formData, setFormData] = useState({
    maquina: "",
    quantidade: "",
    turno: "Manhã",
    data: ""
  });


  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });

  };


  const handleSubmit = () => {

    if (
      !formData.maquina ||
      !formData.quantidade ||
      !formData.data
    ) {
      alert("Preencha todos os campos.");
      return;
    }


    addProduction(formData);


    setFormData({
      maquina: "",
      quantidade: "",
      turno: "Manhã",
      data: ""
    });

  };


  return (
    <div className="production-form">

      <h2>Registrar Produção</h2>


      <div className="form-group">

        <label>Máquina</label>

        <select
          name="maquina"
          value={formData.maquina}
          onChange={handleChange}
        >

          <option value="">
            Selecione
          </option>

          <option>CNC 01</option>
          <option>Robô 02</option>
          <option>Esteira 01</option>

        </select>

      </div>


      <div className="form-group">

        <label>Quantidade Produzida</label>

        <input
          type="number"
          name="quantidade"
          value={formData.quantidade}
          placeholder="Ex: 250"
          onChange={handleChange}
        />

      </div>


      <div className="form-group">

        <label>Turno</label>

        <select
          name="turno"
          value={formData.turno}
          onChange={handleChange}
        >

          <option>Manhã</option>
          <option>Tarde</option>
          <option>Noite</option>

        </select>

      </div>


      <div className="form-group">

        <label>Data</label>

        <input
          type="date"
          name="data"
          value={formData.data}
          onChange={handleChange}
        />

      </div>


      <button onClick={handleSubmit}>
        Registrar Produção
      </button>


    </div>
  );
}

export default ProductionForm;