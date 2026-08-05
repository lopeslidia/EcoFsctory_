import { useEffect } from "react";

import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";
import Card from "../components/card/card";
import Table from "../components/table/table";

import Chart from "../components/chart/chart";

import { EcoFactoryContext } from "../context/EcoFactoryContext";

import { useContext } from "react";

import { get } from "../services/api";


import "./dashboard.css";



function Dashboard() {


  const {

    dashboard,

    setDashboard

  } = useContext(EcoFactoryContext);




  useEffect(()=>{


    async function loadDashboard(){


      try{


        const data = await get("/dashboard");


        setDashboard(data);


      }catch(error){


        console.error(
          "Erro ao carregar dashboard:",
          error
        );


      }


    }



    loadDashboard();


  },[setDashboard]);

  return (

    <>


      <Sidebar />



      <div className="dashboard-container">



        <Header />



        <div className="dashboard-content">



          <div className="cards-container">


            <Card

              titulo="Máquinas Ativas"

              valor={
                dashboard
                ?
                dashboard.maquinasAtivas
                :
                "..."
              }

            />



            <Card

              titulo="Produção Total"

              valor={
                dashboard
                ?
                `${dashboard.producaoTotal} un.`
                :
                "..."
              }

            />



            <Card

              titulo="Máquinas em Manutenção"

              valor={
                dashboard
                ?
                dashboard.maquinasManutencao
                :
                "..."
              }

            />



            <Card

              titulo="Ocorrências Abertas"

              valor={
                dashboard
                ?
                dashboard.ocorrenciasAbertas
                :
                "..."
              }

            />



          </div>

          <div className="charts-container">


            <div className="chart-card">

              <Chart />

            </div>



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





          <Table />




        </div>


      </div>



    </>


  );

}



export default Dashboard;