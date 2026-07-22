import "./reportCard.css";


function ReportCard({titulo, valor, descricao, icone}){


return(

<div className="report-card">


<div className="report-icon">

{icone}

</div>


<div>

<h3>
{titulo}
</h3>


<p className="report-value">
{valor}
</p>


<span>
{descricao}
</span>


</div>


</div>


);


}


export default ReportCard;