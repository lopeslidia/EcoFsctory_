import { useContext } from "react";
import { EcoFactoryContext } from "../../context/EcoFactoryContext";
import "./productionTable.css";


function ProductionTable() {

  const {
    productions
  } = useContext(EcoFactoryContext);


  return (

    <div className="production-table">

      <h2>Produção Registrada</h2>


      <table>

        <thead>

          <tr>
            <th>ID</th>
            <th>Máquina</th>
            <th>Quantidade</th>
            <th>Turno</th>
            <th>Data</th>
          </tr>

        </thead>


        <tbody>

          {productions.map((item)=>(

            <tr key={item.id}>

              <td>{item.id}</td>
              <td>{item.maquina}</td>
              <td>{item.quantidade}</td>
              <td>{item.turno}</td>
              <td>{item.data}</td>

            </tr>

          ))}

        </tbody>


      </table>

    </div>

  );

}


export default ProductionTable;