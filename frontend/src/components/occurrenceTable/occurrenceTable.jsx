import { useContext } from "react";
import { EcoFactoryContext } from "../../context/EcoFactoryContext";

import "./occurrenceTable.css";


function OccurrenceTable(){


const {
occurrences

}=useContext(EcoFactoryContext);



return(

<div className="occurrence-table">


<h2>
Ocorrências Registradas
</h2>


<table>


<thead>

<tr>

<th>ID</th>
<th>Problema</th>
<th>Setor</th>
<th>Prioridade</th>
<th>Status</th>

</tr>

</thead>



<tbody>


{

occurrences.map(item=>(


<tr key={item.id}>


<td>{item.id}</td>

<td>{item.titulo}</td>

<td>{item.setor}</td>

<td>{item.prioridade}</td>

<td>{item.status}</td>


</tr>


))


}


</tbody>


</table>


</div>

);


}


export default OccurrenceTable;