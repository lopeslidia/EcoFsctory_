import "./machineTable.css";
import { useContext } from "react";
import { EcoFactoryContext } from "../../context/EcoFactoryContext";

function MachineTable() {

  const {
  machines,
  deleteMachine,
  setEditingMachine,
 } = useContext(EcoFactoryContext);

  return (
    <div className="machine-table">
      <h2>Máquinas Cadastradas</h2>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Nome</th>
            <th>Modelo</th>
            <th>Status</th>
            <th>Ações</th>
          </tr>
        </thead>

        <tbody>
          {machines.map((maq) => (
            <tr key={maq.id}>
              <td>{maq.id.toString().slice(-4)}</td>
              <td>{maq.nome}</td>
              <td>{maq.modelo}</td>
              <td>{maq.status}</td>

              <td>
                <button className="edit" onClick={() => setEditingMachine(maq)} >
                  Editar
                </button>

                <button
                  className="delete"
                  onClick={() => {

                    const confirmDelete = window.confirm(
                      "Deseja realmente excluir esta máquina?"
                    );

                    if(confirmDelete){
                      deleteMachine(maq.id);
                    }

                  }}
                 >
                  Excluir
                </button>
              </td>

            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}

export default MachineTable;