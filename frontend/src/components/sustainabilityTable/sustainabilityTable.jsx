import "./sustainabilityTable.css";


function SustainabilityTable(){


const dados=[


{
id:1,
setor:"Produção",
energia:"450 kWh",
agua:"1200 L",
residuo:"80 Kg"
},


{
id:2,
setor:"Montagem",
energia:"300 kWh",
agua:"700 L",
residuo:"40 Kg"
},


{
id:3,
setor:"Usinagem",
energia:"520 kWh",
agua:"1500 L",
residuo:"95 Kg"
}


];


return(


<div className="sustainability-table">


<h2>
Monitoramento Ambiental
</h2>


<table>


<thead>

<tr>

<th>ID</th>

<th>Setor</th>

<th>Energia</th>

<th>Água</th>

<th>Resíduos</th>

</tr>

</thead>


<tbody>


{
dados.map(item=>(

<tr key={item.id}>

<td>{item.id}</td>

<td>{item.setor}</td>

<td>{item.energia}</td>

<td>{item.agua}</td>

<td>{item.residuo}</td>


</tr>


))
}


</tbody>


</table>


</div>


);


}


export default SustainabilityTable;