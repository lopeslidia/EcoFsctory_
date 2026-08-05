import { useContext } from "react";

import { EcoFactoryContext } from "../../context/EcoFactoryContext";

import "./productionTable.css";



function ProductionTable() {



  const {

    productions,

    machines,

    deleteProduction,

    setEditingProduction


  } = useContext(EcoFactoryContext);







  function getMachineName(id_maquina){


    const machine = machines.find(

      (maq)=>

        maq.id_maquina === id_maquina

    );



    return machine

      ? machine.nome

      : "Máquina não encontrada";


  }









  function formatDate(date){


    if(!date){

      return "-";

    }



    return new Date(date)

      .toLocaleDateString("pt-BR");


  }









  function handleDelete(id){


    const confirmDelete = window.confirm(

      "Deseja realmente excluir esta produção?"

    );



    if(confirmDelete){


      deleteProduction(id);


    }


  }









  return (



    <div className="production-table">



      <h2>

        Produção Registrada

      </h2>







      <table>



        <thead>



          <tr>


            <th>ID</th>

            <th>Máquina</th>

            <th>Quantidade</th>

            <th>Turno</th>

            <th>Data</th>

            <th>Ações</th>


          </tr>



        </thead>







        <tbody>





          {

          productions.length === 0 ? (



            <tr>


              <td colSpan="6">


                Nenhuma produção registrada


              </td>


            </tr>





          ) : (




            productions.map((item)=>(




              <tr key={item.id_producao}>


                <td>

                  {item.id_producao}

                </td>





                <td>

                  {

                    getMachineName(

                      item.id_maquina

                    )

                  }

                </td>






                <td>

                  {item.quantidade}

                </td>






                <td>

                  {item.turno}

                </td>






                <td>

                  {

                    formatDate(

                      item.data_producao

                    )

                  }

                </td>







                <td>



                  <button

                    className="edit"

                    onClick={()=>


                      setEditingProduction(item)


                    }

                  >

                    Editar

                  </button>







                  <button

                    className="delete"

                    onClick={()=>


                      handleDelete(

                        item.id_producao

                      )


                    }

                  >

                    Excluir

                  </button>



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



export default ProductionTable;