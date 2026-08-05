import { Routes, Route } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import Machines from "./pages/Machines";
import Production from "./pages/Production";
import Sustainability from "./pages/Sustainability";
import Occurrences from "./pages/Occurrences";
import Reports from "./pages/Reports";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Dashboard />} />

      <Route
        path="/machines"
        element={<Machines />}
      />

      <Route
        path="/production"
        element={<Production />}
      />

      <Route
        path="/sustainability"
        element={<Sustainability />}
      />

      <Route
        path="/occurrences"
        element={<Occurrences />}
      />

      <Route
        path="/reports"
        element={<Reports />}
      />
    </Routes>
  );
}

export default App;