import "./occurrenceCard.css";


function OccurrenceCard({titulo, valor, icone}){


return(

<div className="occurrence-card">


<div className="occurrence-icon">

{icone}

</div>


<div>

<h3>

{titulo}

</h3>


<p>

{valor}

</p>


</div>


</div>


);


}


export default OccurrenceCard;