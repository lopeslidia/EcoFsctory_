import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";
import Card from "../components/card/card";
import Table from "../components/table/table";

import "./dashboard.css";

function Dashboard() {
  return (
    <>
      <Sidebar />

      <div className="dashboard-container">

        <Header />

        <div className="dashboard-content">

          {/* Cards */}
          <div className="cards-container">

            <Card 
              titulo="Máquinas Ativas" 
              valor="18" 
            />

            <Card 
              titulo="Produção Hoje" 
              valor="2.450 un." 
            />

            <Card 
              titulo="Consumo Energia" 
              valor="325 kWh" 
            />

            <Card 
              titulo="Ocorrências" 
              valor="3" 
            />

          </div>



          {/* Área dos gráficos */}
          <div className="charts-container">


            {/* Gráfico Principal */}
            <div className="chart-card">

              <h3>
                Produção dos últimos dias
              </h3>


              <div className="chart-placeholder">

                📈 Aqui ficará o gráfico de produção

              </div>

            </div>



            {/* Indicadores */}
            <div className="indicators-card">

              <h3>
                Indicadores
              </h3>


              <div className="indicators-content">

                <p>
                  🌱 CO₂ economizado
                </p>

                <h2>
                  1.250 kg
                </h2>


                <hr />


                <p>
                  ♻️ Reciclagem
                </p>

                <h2>
                  87%
                </h2>


                <hr />


                <p>
                  ⚡ Eficiência
                </p>

                <h2>
                  96%
                </h2>

              </div>

            </div>


          </div>



          {/* Tabela de ocorrências */}
          <Table />


        </div>

      </div>

    </>
  );
}

export default Dashboard;