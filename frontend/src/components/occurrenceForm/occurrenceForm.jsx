import { useState, useContext } from "react";
import { EcoFactoryContext } from "../../context/EcoFactoryContext";
import "./occurrenceForm.css";


function OccurrenceForm(){

const { addOccurrence } = useContext(EcoFactoryContext);


const [formData,setFormData] = useState({

titulo:"",
setor:"Produção",
prioridade:"Baixa",
descricao:"",
status:"Pendente"

});



const handleChange=(e)=>{

setFormData({

...formData,

[e.target.name]:e.target.value

});

};



const handleSubmit=()=>{


if(!formData.titulo){

alert("Informe o título da ocorrência.");

return;

}


addOccurrence(formData);



setFormData({

titulo:"",
setor:"Produção",
prioridade:"Baixa",
descricao:"",
status:"Pendente"

});


};



return(

<div className="occurrence-form">


<h2>
Registrar Ocorrência
</h2>


<div className="form-group">

<label>
Título
</label>


<input

type="text"

name="titulo"

placeholder="Ex: Falha no motor CNC"

value={formData.titulo}

onChange={handleChange}

/>

</div>



<div className="form-group">

<label>
Setor
</label>


<select

name="setor"

value={formData.setor}

onChange={handleChange}

>

<option>Produção</option>
<option>Manutenção</option>
<option>Ambiental</option>
<option>Qualidade</option>


</select>

</div>



<div className="form-group">

<label>
Prioridade
</label>


<select

name="prioridade"

value={formData.prioridade}

onChange={handleChange}

>

<option>Baixa</option>
<option>Média</option>
<option>Alta</option>
<option>Crítica</option>


</select>

</div>



<div className="form-group">


<label>
Descrição
</label>


<textarea

name="descricao"

placeholder="Descreva o problema..."

value={formData.descricao}

onChange={handleChange}

/>


</div>



<button onClick={handleSubmit}>

Cadastrar Ocorrência

</button>



</div>

);

}


export default OccurrenceForm;