import "./reportTable.css";


function ReportTable(){


const relatorios=[


{
id:1,
tipo:"Produção",
periodo:"Julho/2026",
resultado:"12.500 peças"
},


{
id:2,
tipo:"Máquinas",
periodo:"Julho/2026",
resultado:"95% eficiência"
},


{
id:3,
tipo:"Ambiental",
periodo:"Julho/2026",
resultado:"78% reciclagem"
},


{
id:4,
tipo:"Ocorrências",
periodo:"Julho/2026",
resultado:"25 registros"
}



];



return(


<div className="report-table">


<h2>
Relatórios Disponíveis
</h2>



<table>


<thead>

<tr>

<th>ID</th>

<th>Tipo</th>

<th>Período</th>

<th>Resultado</th>

</tr>

</thead>



<tbody>


{

relatorios.map(item=>(


<tr key={item.id}>


<td>
{item.id}
</td>


<td>
{item.tipo}
</td>


<td>
{item.periodo}
</td>


<td>
{item.resultado}
</td>



</tr>


))


}


</tbody>


</table>


</div>


);


}


export default ReportTable;