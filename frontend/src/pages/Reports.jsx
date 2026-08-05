import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";


import ReportCard from "../components/reportCard/reportCard";
import ReportTable from "../components/reportTable/reportTable";


import "./Reports.css";



function Reports(){


return(


<>


<Sidebar/>


<div className="reports-page">


<Header/>


<div className="reports-content">


<h1 className="reports-title">

Relatórios e Indicadores

</h1>



<div className="report-cards">



<ReportCard

titulo="Produção"

valor="12.500"

descricao="Peças produzidas"

icone="🏭"

/>



<ReportCard

titulo="Eficiência"

valor="95%"

descricao="Máquinas"

icone="⚙️"

/>



<ReportCard

titulo="Sustentabilidade"

valor="78%"

descricao="Reciclagem"

icone="🌱"

/>



<ReportCard

titulo="Ocorrências"

valor="25"

descricao="Registradas"

icone="⚠️"

/>



</div>




<ReportTable/>




</div>


</div>


</>


);


}


export default Reports;