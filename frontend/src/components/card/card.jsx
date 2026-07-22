import "./card.css";

function Card({ titulo, valor, cor }) {
  return (
    <div className="card" style={{ borderLeft: `6px solid ${cor}` }}>
      <h3>{titulo}</h3>
      <h1>{valor}</h1>
    </div>
  );
}

export default Card;