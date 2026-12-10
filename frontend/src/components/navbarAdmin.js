import { Link, useNavigate, useLocation } from "react-router-dom";

const NavbarAdmin = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    if (window.confirm("Voulez-vous vraiment vous déconnecter ?")) {
      localStorage.removeItem("admin");
      localStorage.removeItem("token");
      navigate("/admin");
    }
  };

  // Petit helper pour savoir quel lien est actif
  const isActive = (path) => location.pathname === path;

  return (
    <nav className="bg-[#2C2825]/95 backdrop-blur-md border-b border-[#D4B595]/10 sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex justify-between h-16 md:h-20 items-center">
          
          {/* LOGO / ACCUEIL DASHBOARD */}
          <Link to="/admin/dashboard" className="flex flex-col group">
            <h1 className="text-sm md:text-base font-serif italic font-bold tracking-[0.2em] text-[#E5DCD3] group-hover:text-[#D4B595] transition-colors">
              CLOS <span className="font-light tracking-tighter text-[#D4B595]/60 group-hover:text-[#E5DCD3]">ADMIN</span>
            </h1>
            <span className="text-[6px] uppercase tracking-[0.5em] text-[#D4B595]/40 mt-0.5">Management</span>
          </Link>

          {/* MENU CENTRAL */}
          <div className="hidden md:flex items-center space-x-8 lg:space-x-12">
            <Link
              to="/admin/dashboard"
              className={`relative text-[9px] lg:text-[10px] uppercase tracking-[0.3em] transition-all py-2 group ${
                isActive("/admin/dashboard") 
                ? "text-[#D4B595] font-bold" 
                : "text-[#E5DCD3]/60 hover:text-[#E5DCD3]"
              }`}
            >
              Dashboard
              {isActive("/admin/dashboard") && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4B595] animate-slide-in"></span>
              )}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4B595] group-hover:w-full transition-all duration-300"></span>
            </Link>
            
            <Link
              to="/admin/reservations"
              className={`relative text-[9px] lg:text-[10px] uppercase tracking-[0.3em] transition-all py-2 group ${
                isActive("/admin/reservations") 
                ? "text-[#D4B595] font-bold" 
                : "text-[#E5DCD3]/60 hover:text-[#E5DCD3]"
              }`}
            >
              Réservations
              {isActive("/admin/reservations") && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4B595] animate-slide-in"></span>
              )}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4B595] group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              to="/admin/chambres"
              className={`relative text-[9px] lg:text-[10px] uppercase tracking-[0.3em] transition-all py-2 group ${
                isActive("/admin/chambres")
                ? "text-[#D4B595] font-bold"
                : "text-[#E5DCD3]/60 hover:text-[#E5DCD3]"
              }`}
            >
              Chambres
              {isActive("/admin/chambres") && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4B595] animate-slide-in"></span>
              )}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4B595] group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              to="/admin/parametres"
              className={`relative text-[9px] lg:text-[10px] uppercase tracking-[0.3em] transition-all py-2 group ${
                isActive("/admin/parametres")
                ? "text-[#D4B595] font-bold"
                : "text-[#E5DCD3]/60 hover:text-[#E5DCD3]"
              }`}
            >
              Paramètres
              {isActive("/admin/parametres") && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#D4B595] animate-slide-in"></span>
              )}
              <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#D4B595] group-hover:w-full transition-all duration-300"></span>
            </Link>
          </div>

          {/* ACTIONS DROITE */}
          <div className="flex items-center gap-4 md:gap-6">
            {/* Indicateur de connexion */}
            <div className="hidden md:flex items-center gap-2">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
              <span className="text-[7px] uppercase tracking-widest text-[#E5DCD3]/40">Connecté</span>
            </div>

            <Link
              to="/admin/mot-de-passe"
              className="hidden md:inline text-[9px] uppercase tracking-[0.2em] text-[#E5DCD3]/50 hover:text-[#D4B595] transition-colors"
            >
              Mot de passe
            </Link>

            <div className="h-6 md:h-8 w-[1px] bg-[#D4B595]/20 hidden md:block"></div>
            
            <button
              onClick={handleLogout}
              className="group flex items-center gap-2 text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-red-400/70 hover:text-red-400 transition-all font-medium"
            >
              <span className="hidden md:inline">Déconnexion</span>
              <span className="md:hidden">Exit</span>
              <span className="text-base md:text-lg transform group-hover:translate-x-1 transition-transform">→</span>
            </button>
          </div>

        </div>
      </div>

      {/* Menu mobile simplifié (si besoin) */}
      <div className="md:hidden border-t border-[#D4B595]/10 px-4 py-2 flex justify-center gap-6 bg-[#2C2825]/90">
        <Link
          to="/admin/dashboard"
          className={`text-[8px] uppercase tracking-widest ${
            isActive("/admin/dashboard") ? "text-[#D4B595]" : "text-[#E5DCD3]/40"
          }`}
        >
          Dash
        </Link>
        <Link
          to="/admin/reservations"
          className={`text-[8px] uppercase tracking-widest ${
            isActive("/admin/reservations") ? "text-[#D4B595]" : "text-[#E5DCD3]/40"
          }`}
        >
          Résas
        </Link>
        <Link
          to="/admin/chambres"
          className={`text-[8px] uppercase tracking-widest ${
            isActive("/admin/chambres") ? "text-[#D4B595]" : "text-[#E5DCD3]/40"
          }`}
        >
          Rooms
        </Link>
        <Link
          to="/admin/parametres"
          className={`text-[8px] uppercase tracking-widest ${
            isActive("/admin/parametres") ? "text-[#D4B595]" : "text-[#E5DCD3]/40"
          }`}
        >
          Réglages
        </Link>
      </div>

      <style>{`
        @keyframes slide-in {
          from { width: 0; }
          to { width: 100%; }
        }
        .animate-slide-in {
          animation: slide-in 0.3s forwards ease-out;
        }
      `}</style>
    </nav>
  );
};

export default NavbarAdmin;