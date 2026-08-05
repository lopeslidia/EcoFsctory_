import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";


import OccurrenceCard from "../components/occurrenceCard/occurrenceCard";

import OccurrenceForm from "../components/occurrenceForm/occurrenceForm";

import OccurrenceTable from "../components/occurrenceTable/occurrenceTable";


import "./Occurrences.css";



function Occurrences(){


return(


<>


<Sidebar/>


<div className="occurrences-page">


<Header/>


<div className="occurrences-content">



<h1 className="occurrences-title">

Controle de Ocorrências

</h1>




<div className="occurrence-cards">



<OccurrenceCard

titulo="Total"

valor="25"

icone="⚠️"

/>


<OccurrenceCard

titulo="Pendentes"

valor="12"

icone="⏳"

/>



<OccurrenceCard

titulo="Resolvidas"

valor="10"

icone="✔️"

/>



<OccurrenceCard

titulo="Críticas"

valor="3"

icone="🚨"

/>



</div>




<div className="occurrence-grid">


<OccurrenceForm/>


<OccurrenceTable/>


</div>




</div>


</div>


</>


);


}


export default Occurrences;