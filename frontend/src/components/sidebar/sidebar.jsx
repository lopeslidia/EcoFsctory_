import { NavLink } from "react-router-dom";
import {
  FaHome,
  FaIndustry,
  FaBoxOpen,
  FaLeaf,
  FaExclamationTriangle,
  FaChartBar,
} from "react-icons/fa";

import "./sidebar.css";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2 className="logo">EcoFactory</h2>

      <nav>
        <NavLink to="/" end>
          <FaHome />
          <span>Dashboard</span>
        </NavLink>

        <NavLink to="/machines">
          <FaIndustry />
          <span>Máquinas</span>
        </NavLink>

        <NavLink to="/production">
          <FaBoxOpen />
          <span>Produção</span>
        </NavLink>

        <NavLink to="/sustainability">
          <FaLeaf />
          <span>Sustentabilidade</span>
        </NavLink>

        <NavLink to="/occurrences">
          <FaExclamationTriangle />
          <span>Ocorrências</span>
        </NavLink>

        <NavLink to="/reports">
          <FaChartBar />
          <span>Relatórios</span>
        </NavLink>
      </nav>
    </aside>
  );
}

export default Sidebar;