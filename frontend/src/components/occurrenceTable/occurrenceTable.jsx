import { useContext } from "react";

import { EcoFactoryContext } from "../../context/EcoFactoryContext";

import "./occurrenceTable.css";



function OccurrenceTable(){



const {

occurrences,

machines

}=useContext(EcoFactoryContext);







function getMachineName(id_maquina){


const machine = machines.find(

(maq)=>

maq.id_maquina === id_maquina

);



return machine

?

machine.nome

:

"Máquina não encontrada";


}






return(


<div className="occurrence-table">


<h2>
Ocorrências Registradas
</h2>





<table>



<thead>

<tr>

<th>ID</th>

<th>Máquina</th>

<th>Problema</th>

<th>Setor</th>

<th>Prioridade</th>

<th>Status</th>


</tr>

</thead>






<tbody>




{

occurrences.length === 0 ? (


<tr>

<td colSpan="6">

Nenhuma ocorrência registrada

</td>

</tr>



)

:

(



occurrences.map(item=>(


<tr key={item.id_ocorrencia || item.id}>


<td>

{item.id_ocorrencia || item.id}

</td>



<td>

{
getMachineName(
item.id_maquina
)
}

</td>



<td>

{item.titulo}

</td>



<td>

{item.setor}

</td>



<td>

{item.prioridade}

</td>



<td>

{item.status}

</td>



</tr>



))


)


}



</tbody>




</table>



</div>


);


}



export default OccurrenceTable;