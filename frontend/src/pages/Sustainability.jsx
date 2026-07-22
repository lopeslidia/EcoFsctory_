import Sidebar from "../components/sidebar/sidebar";
import Header from "../components/header/header";


import SustainabilityCard from "../components/sustainabilityCard/sustainabilityCard";
import SustainabilityTable from "../components/sustainabilityTable/sustainabilityTable";


import "./Sustainability.css";



function Sustainability(){


return(


<>


<Sidebar/>


<div className="sustainability-page">


<Header/>



<div className="sustainability-content">


<h1 className="sustainability-title">

Gestão de Sustentabilidade

</h1>



<div className="sustainability-cards">


<SustainabilityCard

titulo="Energia"

valor="1270"

unidade="kWh"

icone="⚡"

/>



<SustainabilityCard

titulo="Água"

valor="3400"

unidade="L"

icone="💧"

/>



<SustainabilityCard

titulo="Resíduos"

valor="215"

unidade="Kg"

icone="♻️"

/>



<SustainabilityCard

titulo="Reciclagem"

valor="78"

unidade="%"

icone="🌱"

/>



</div>




<SustainabilityTable/>


</div>



</div>



</>


);


}



export default Sustainability;