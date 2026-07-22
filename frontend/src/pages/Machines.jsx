import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";
import MachineForm from "../components/machineForm/machineForm";
import MachineTable from "../components/MachineTable/machineTable";

import "./Machines.css";

function Machines() {
  return (
    <>
      <Sidebar />

      <div className="machine-page">
        <Header />

        <div className="machine-content">

          <h1 className="machine-title">
            Gerenciamento de Máquinas
          </h1>

          <div className="machine-grid">

            <MachineForm />

            <MachineTable />

          </div>

        </div>
      </div>
    </>
  );
}

export default Machines;