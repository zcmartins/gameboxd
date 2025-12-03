import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Games from "./pages/Games";
import GamePage from "./pages/Gamepage";
import Lists from "./pages/Lists";
import Members from "./pages/Members";
import Jornal from "./pages/Jornal";
import JornalPage from "./pages/JornalPage";
import Auth from "./pages/Auth";
import UserPage from "./pages/UserPage";
import Plus from "./pages/Plus"; // ✅ Importa a página Plus

import PrivateRoute from "./components/PrivateRoute";

// IMPORTA O DASHBOARD
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>

        {/* ---------------------------- */}
        {/* 🔓 Rota pública (login) */}
        {/* ---------------------------- */}
        <Route path="/auth" element={<Auth />} />

        {/* ---------------------------- */}
        {/* 🔒 Rotas protegidas */}
        {/* ---------------------------- */}
        <Route
          path="/*"
          element={
            <PrivateRoute>
              <>
                <Navbar />
                <Routes>
                  <Route path="/" element={<Home />} />
                  <Route path="/games" element={<Games />} />
                  <Route path="/game/:id" element={<GamePage />} />
                  <Route path="/lists" element={<Lists />} />
                  <Route path="/members" element={<Members />} />
                  <Route path="/jornal" element={<Jornal />} />
                  <Route path="/jornal/:id" element={<JornalPage />} />
                  <Route path="/user/:id" element={<UserPage />} />
                  <Route path="/dashboard" element={<Dashboard />} />

                  {/* 🔹 Rota Plus (apenas usuários normais) */}
                  <Route path="/plus" element={<Plus />} />
                </Routes>
              </>
            </PrivateRoute>
          }
        />

      </Routes>
    </Router>
  );
}
