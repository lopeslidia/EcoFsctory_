import { useState, useContext } from "react";

import { EcoFactoryContext } from "../../context/EcoFactoryContext";

import "./occurrenceForm.css";


function OccurrenceForm(){


const {
    addOccurrence,
    machines
} = useContext(EcoFactoryContext);




const initialForm = {

    id_maquina:"",
    titulo:"",
    setor:"Produção",
    prioridade:"Baixa",
    descricao:"",
    status:"Aberta",
    data_ocorrencia:""

};



const [formData,setFormData] = useState(
    initialForm
);






function handleChange(e){


    setFormData({

        ...formData,

        [e.target.name]:e.target.value

    });


}







async function handleSubmit(){


    if(
        !formData.titulo ||
        !formData.id_maquina
    ){

        alert(
            "Informe a máquina e o título da ocorrência."
        );

        return;

    }




    await addOccurrence(formData);



    setFormData(initialForm);


}







return(


<div className="occurrence-form">


<h2>
Registrar Ocorrência
</h2>





<div className="form-group">

<label>
Máquina
</label>


<select

name="id_maquina"

value={formData.id_maquina}

onChange={handleChange}

>


<option value="">

Selecione

</option>



{

machines.map((maq)=>(


<option

key={maq.id_maquina}

value={maq.id_maquina}

>

{maq.nome}

</option>


))

}



</select>


</div>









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


<option>
Produção
</option>

<option>
Manutenção
</option>

<option>
Ambiental
</option>

<option>
Qualidade
</option>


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


<option>
Baixa
</option>

<option>
Média
</option>

<option>
Alta
</option>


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








<div className="form-group">

<label>
Data
</label>


<input

type="date"

name="data_ocorrencia"

value={formData.data_ocorrencia}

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