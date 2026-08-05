import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";


import "./chart.css";



function Chart() {


  const dados = [

    {
      dia: "Seg",
      producao: 120
    },

    {
      dia: "Ter",
      producao: 190
    },

    {
      dia: "Qua",
      producao: 160
    },

    {
      dia: "Qui",
      producao: 240
    },

    {
      dia: "Sex",
      producao: 300
    },

    {
      dia: "Sáb",
      producao: 210
    },

    {
      dia: "Dom",
      producao: 260
    }

  ];



  return (

    <div className="chart">


      <h2>
        Produção da Semana
      </h2>



      <ResponsiveContainer

        width="100%"

        height={300}

      >


        <LineChart data={dados}>


          <CartesianGrid

            strokeDasharray="3 3"

          />



          <XAxis

            dataKey="dia"

          />



          <YAxis />



          <Tooltip />



          <Line

            type="monotone"

            dataKey="producao"

            stroke="#2563eb"

            strokeWidth={3}

          />


        </LineChart>


      </ResponsiveContainer>



    </div>

  );

}



export default Chart;