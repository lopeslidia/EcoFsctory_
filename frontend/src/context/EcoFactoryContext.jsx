import { createContext, useState } from "react";

import machinesData from "../data/machinesData";
import productionData from "../data/productionData";
import occurrenceData from "../data/occurrenceData";

export const EcoFactoryContext = createContext();

export function EcoFactoryProvider({ children }) {

  const [machines, setMachines] = useState(machinesData);
  const [editingMachine, setEditingMachine] = useState(null);
  const [productions, setProductions] = useState(productionData);
  const [occurrences, setOccurrences] = useState(occurrenceData);

  const addOccurrence = (occurrence) => {

  const newOccurrence = {

    id: Date.now(),

    ...occurrence

  };


  setOccurrences((prev)=>[
    ...prev,
    newOccurrence
  ]);

};

  const addProduction = (production) => {

  const newProduction = {

    id: Date.now(),
    ...production

  };


  setProductions((prev)=>[
    ...prev,
    newProduction
  ]);

 };

  const addMachine = (machine) => {
    const newMachine = {
      id: Date.now(),
      ...machine,
    };

    setMachines((prev) => [...prev, newMachine]);
  };

  const deleteMachine = (id) => {

  setMachines((prev) =>
    prev.filter(
      (machine) => machine.id !== id
    )
  );

  if(editingMachine?.id === id){
    setEditingMachine(null);
  }

  };

  const editMachine = (machineUpdated) => {
    setMachines((prev) =>
      prev.map((machine) =>
        machine.id === machineUpdated.id
          ? machineUpdated
          : machine
      )
    );
  };

  const value = {
  machines,
  addMachine,
  deleteMachine,
  editMachine,
  editingMachine,
  setEditingMachine,
  productions,
  addProduction,
  occurrences,
  addOccurrence,
 };

  return (
    <EcoFactoryContext.Provider value={value}>
      {children}
    </EcoFactoryContext.Provider>
  );
}