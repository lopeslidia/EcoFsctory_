import "./table.css";

function Table() {
  const dados = [
    {
      maquina: "Prensa 01",
      tipo: "Parada",
      data: "15/07/2026",
      status: "Aberto",
    },
    {
      maquina: "Esteira 02",
      tipo: "Manutenção",
      data: "15/07/2026",
      status: "Em andamento",
    },
    {
      maquina: "Robô 03",
      tipo: "Falha",
      data: "14/07/2026",
      status: "Resolvido",
    },
    {
      maquina: "Forno 01",
      tipo: "Inspeção",
      data: "14/07/2026",
      status: "Concluído",
    },
  ];

  return (
    <div className="table-container">
      <h3>Últimas Ocorrências</h3>

      <table>
        <thead>
          <tr>
            <th>Máquina</th>
            <th>Tipo</th>
            <th>Data</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {dados.map((item, index) => (
            <tr key={index}>
              <td>{item.maquina}</td>
              <td>{item.tipo}</td>
              <td>{item.data}</td>
              <td>{item.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Table;