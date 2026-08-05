import {
  createContext,
  useState,
  useEffect
} from "react";


import {
  get,
  post,
  put,
  remove
} from "../services/api";



export const EcoFactoryContext = createContext();





export function EcoFactoryProvider({ children }) {



  // ================================
  // ESTADOS
  // ================================


  const [machines, setMachines] = useState([]);

  const [editingMachine, setEditingMachine] = useState(null);



  const [productions, setProductions] = useState([]);

  const [editingProduction, setEditingProduction] = useState(null);



  const [occurrences, setOccurrences] = useState([]);

  const [dashboard, setDashboard] = useState(null);









  // ================================
  // MÁQUINAS
  // ================================



  async function loadMachines(){


    try{


      const response = await get(
        "/machines"
      );


      setMachines(
        response.data || response
      );



    }catch(error){


      console.error(
        "Erro ao carregar máquinas:",
        error
      );


    }


  }







  async function addMachine(machine){


    try{


      await post(
        "/machines",
        machine
      );


      await loadMachines();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao cadastrar máquina:",
        error
      );


    }


  }







  async function editMachine(machine){


    try{


      await put(

        `/machines/${machine.id_maquina}`,

        machine

      );



      await loadMachines();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao editar máquina:",
        error
      );


    }


  }







  async function deleteMachine(id){


    try{


      await remove(

        `/machines/${id}`

      );


      await loadMachines();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao excluir máquina:",
        error
      );


    }


  }









  // ================================
  // PRODUÇÃO
  // ================================



  async function loadProductions(){


    try{


      const response = await get(

        "/productions"

      );


      setProductions(

        response.data || response

      );



    }catch(error){


      console.error(
        "Erro ao carregar produções:",
        error
      );


    }


  }









  async function addProduction(production){


    try{


      await post(

        "/productions",

        production

      );



      await loadProductions();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao cadastrar produção:",
        error
      );


    }


  }









  async function editProduction(production){


    try{


      await put(

        `/productions/${production.id_producao}`,

        production

      );



      await loadProductions();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao editar produção:",
        error
      );


    }


  }









  async function deleteProduction(id){


    try{


      await remove(

        `/productions/${id}`

      );



      await loadProductions();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao excluir produção:",
        error
      );


    }


  }









  // ================================
  // OCORRÊNCIAS
  // ================================



  async function loadOccurrences(){


    try{


      const response = await get(

        "/occurrences"

      );


      setOccurrences(

        response.data || response

      );



    }catch(error){


      console.error(
        "Erro ao carregar ocorrências:",
        error
      );


    }


  }









  async function addOccurrence(occurrence){


    try{


      await post(

        "/occurrences",

        occurrence

      );



      await loadOccurrences();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao cadastrar ocorrência:",
        error
      );


    }


  }









  async function editOccurrence(occurrence){


    try{


      await put(

        `/occurrences/${occurrence.id_ocorrencia}`,

        occurrence

      );



      await loadOccurrences();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao editar ocorrência:",
        error
      );


    }


  }









  async function deleteOccurrence(id){


    try{


      await remove(

        `/occurrences/${id}`

      );



      await loadOccurrences();

      await loadDashboard();



    }catch(error){


      console.error(
        "Erro ao excluir ocorrência:",
        error
      );


    }


  }









  // ================================
  // DASHBOARD
  // ================================



  async function loadDashboard(){


    try{


      const response = await get(

        "/dashboard"

      );



      setDashboard(

        response.data || response

      );



    }catch(error){


      console.error(
        "Erro ao carregar dashboard:",
        error
      );


    }


  }









  // ================================
  // INICIALIZAÇÃO
  // ================================



  useEffect(()=>{


    loadMachines();

    loadProductions();

    loadOccurrences();

    loadDashboard();


  },[]);









  const value = {


    // Máquinas

    machines,

    setMachines,

    addMachine,

    editMachine,

    deleteMachine,


    editingMachine,

    setEditingMachine,





    // Produção

    productions,

    setProductions,

    loadProductions,

    addProduction,

    editProduction,

    deleteProduction,


    editingProduction,

    setEditingProduction,





    // Ocorrências

    occurrences,

    setOccurrences,

    loadOccurrences,

    addOccurrence,

    editOccurrence,

    deleteOccurrence,





    // Dashboard

    dashboard,

    setDashboard,

    loadDashboard


  };









  return (

    <EcoFactoryContext.Provider

      value={value}

    >

      {children}


    </EcoFactoryContext.Provider>

  );


}