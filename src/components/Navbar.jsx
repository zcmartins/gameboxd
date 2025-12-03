import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [user, setUser] = useState(null);
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const loggedIn = localStorage.getItem("loggedIn") === "true";

    if (storedUser && loggedIn) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("user");
    localStorage.removeItem("loggedIn");
    setUser(null);
    navigate("/auth");
  };

  const goToProfile = () => {
    if (user && user.id) navigate(`/user/${user.id}`);
  };

  const isAdmin = user?.accountType === "adm"; // 👈 verificação de ADM

  return (
    <nav className="fixed top-0 left-0 w-full bg-zinc-950/90 border-b border-zinc-800 backdrop-blur-lg z-50">
      <div className="flex items-center justify-between px-6 md:px-[10%] py-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          <span className="text-green-500">Game</span>
          <span className="text-white">Boxd</span>
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex items-center gap-8 text-gray-300 text-sm">
          <Link to="/" className="hover:text-white transition">Início</Link>
          <Link to="/games" className="hover:text-white transition">Jogos</Link>
          <Link to="/lists" className="hover:text-white transition">Listas</Link>
          <Link to="/members" className="hover:text-white transition">Membros</Link>
          <Link to="/jornal" className="hover:text-white transition">Jornal</Link>

          {/* ⭐ SE FOR ADM MOSTRA O DASHBOARD */}
          {isAdmin && (
            <Link
              to="/dashboard"
              className="text-red-400 font-semibold hover:text-red-300 transition"
            >
              Dashboard
            </Link>
          )}
        </div>

        {/* BOTÕES DESKTOP */}
        <div className="hidden md:flex items-center gap-4">
          {user ? (
            <>
              <button
                onClick={goToProfile}
                className="flex items-center gap-2 bg-zinc-900/80 px-3 py-1.5 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition"
              >
                <img
                  src={`https://api.dicebear.com/8.x/identicon/svg?seed=${encodeURIComponent(
                    user.user || "User"
                  )}`}
                  alt="Avatar"
                  className="w-8 h-8 rounded-md"
                />
                <span className="text-gray-200 text-sm font-medium">
                  {user.user}
                </span>
              </button>

              <button
                onClick={handleLogout}
                className="px-3 py-1 bg-red-600 hover:bg-red-500 text-sm rounded-md font-medium transition"
              >
                Sair
              </button>
            </>
          ) : (
            <Link
              to="/auth"
              className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-md font-medium text-sm"
            >
              Entrar
            </Link>
          )}
        </div>

        {/* BOTÃO MOBILE */}
        <button className="md:hidden text-gray-300" onClick={() => setOpen(!open)}>
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MENU MOBILE */}
      {open && (
        <div className="md:hidden flex flex-col bg-zinc-950/95 border-t border-zinc-800 px-6 pb-4 animate-slideDown">

          <Link
            to="/"
            className="py-3 text-gray-300 hover:text-white transition"
            onClick={() => setOpen(false)}
          >
            Início
          </Link>

          <Link
            to="/games"
            className="py-3 text-gray-300 hover:text-white transition"
            onClick={() => setOpen(false)}
          >
            Jogos
          </Link>

          <Link
            to="/lists"
            className="py-3 text-gray-300 hover:text-white transition"
            onClick={() => setOpen(false)}
          >
            Listas
          </Link>

          <Link
            to="/members"
            className="py-3 text-gray-300 hover:text-white transition"
            onClick={() => setOpen(false)}
          >
            Membros
          </Link>

          <Link
            to="/jornal"
            className="py-3 text-gray-300 hover:text-white transition"
            onClick={() => setOpen(false)}
          >
            Jornal
          </Link>

          {/* ⭐ DASHBOARD NO MOBILE */}
          {isAdmin && (
            <Link
              to="/dashboard"
              className="py-3 text-red-400 font-semibold hover:text-red-300 transition"
              onClick={() => setOpen(false)}
            >
              Dashboard
            </Link>
          )}

          {/* BOTÕES MOBILE */}
          <div className="mt-4 border-t border-zinc-800 pt-4">
            {user ? (
              <>
                <button
                  onClick={() => {
                    goToProfile();
                    setOpen(false);
                  }}
                  className="w-full flex items-center gap-3 bg-zinc-900/80 px-4 py-2 rounded-lg border border-zinc-800 hover:bg-zinc-800 transition"
                >
                  <img
                    src={`https://api.dicebear.com/8.x/identicon/svg?seed=${encodeURIComponent(
                      user.user || "User"
                    )}`}
                    alt="Avatar"
                    className="w-8 h-8 rounded-md"
                  />
                  <span className="text-gray-200 text-sm font-medium">
                    {user.user}
                  </span>
                </button>

                <button
                  onClick={() => {
                    handleLogout();
                    setOpen(false);
                  }}
                  className="w-full mt-3 px-4 py-2 bg-red-600 hover:bg-red-500 rounded-md font-medium text-sm transition"
                >
                  Sair
                </button>
              </>
            ) : (
              <Link
                to="/auth"
                onClick={() => setOpen(false)}
                className="block w-full text-center mt-2 px-4 py-3 bg-green-600 hover:bg-green-500 rounded-md font-medium text-sm"
              >
                Entrar
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
