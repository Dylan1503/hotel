import React, { useState, useEffect } from "react";
import { Link, useNavigate, useLocation } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const isAdminLoggedIn = !!localStorage.getItem("token");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Fermer le menu mobile quand on change de page
  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");
    navigate("/");
  };

  const isActive = (path) => location.pathname === path;

  const navLinks = [
    { name: "Accueil", path: "/" },
    { name: "Chambres", path: "/chambres" },
    { name: "Localisation", path: "/localisation" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 ease-in-out ${
          isScrolled || isMenuOpen
            ? "bg-[#2C2825]/95 backdrop-blur-md py-4 shadow-lg" 
            : "bg-transparent py-8"
        }`}
      >
        <div className="container mx-auto flex items-center justify-between px-6 md:px-12">
          
          {/* LOGO - adapté à la nouvelle palette */}
          <Link 
            to="/" 
            className={`text-lg tracking-[0.3em] font-serif uppercase transition-colors duration-500 z-[110] ${
              isScrolled || isMenuOpen ? "text-[#E5DCD3]" : "text-[#E5DCD3]"
            }`}
          >
            Clos <span className="italic font-light text-[#D4B595]">des Rêves</span>
          </Link>

          {/* NAVIGATION DESKTOP */}
          <div className="hidden md:flex items-center space-x-12">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`relative text-[10px] uppercase tracking-[0.2em] transition-all duration-500 group ${
                  isScrolled ? "text-[#E5DCD3]/70 hover:text-[#D4B595]" : "text-[#E5DCD3]/80 hover:text-[#D4B595]"
                } ${isActive(link.path) ? "text-[#D4B595] font-bold" : ""}`}
              >
                {link.name}
                <span className={`absolute -bottom-2 left-0 w-0 h-[1px] transition-all duration-500 group-hover:w-full ${
                  isScrolled ? "bg-[#D4B595]" : "bg-[#D4B595]"
                } ${isActive(link.path) ? "w-full bg-[#D4B595]" : ""}`}></span>
              </Link>
            ))}
          </div>

          {/* ACTIONS (Desktop) - adapté */}
          <div className="hidden md:flex items-center space-x-6">
            {!isAdminLoggedIn ? (
              <Link
                to="/admin"
                className={`text-[10px] uppercase tracking-widest px-6 py-2 border transition-all duration-500 ${
                  isScrolled 
                    ? "border-[#D4B595]/30 text-[#E5DCD3] hover:border-[#D4B595] hover:text-[#D4B595]" 
                    : "border-[#D4B595]/30 text-[#E5DCD3] hover:border-[#D4B595] hover:text-[#D4B595]"
                }`}
              >
                Privé
              </Link>
            ) : (
              <button 
                onClick={handleLogout} 
                className="text-[10px] uppercase tracking-widest bg-[#D4B595] text-[#2C2825] px-6 py-2 hover:bg-[#E5DCD3] transition-all duration-500"
              >
                Déconnexion
              </button>
            )}
          </div>

          {/* BOUTON BURGER (Mobile uniquement) - adapté */}
          <button 
            className="md:hidden z-[110] flex flex-col space-y-1.5 p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <span className={`h-[1px] w-6 transition-all duration-300 ${isScrolled || isMenuOpen ? "bg-[#E5DCD3]" : "bg-[#E5DCD3]"} ${isMenuOpen ? "rotate-45 translate-y-2" : ""}`}></span>
            <span className={`h-[1px] w-6 transition-all duration-300 ${isScrolled || isMenuOpen ? "bg-[#E5DCD3]" : "bg-[#E5DCD3]"} ${isMenuOpen ? "opacity-0" : ""}`}></span>
            <span className={`h-[1px] w-6 transition-all duration-300 ${isScrolled || isMenuOpen ? "bg-[#E5DCD3]" : "bg-[#E5DCD3]"} ${isMenuOpen ? "-rotate-45 -translate-y-2" : ""}`}></span>
          </button>
        </div>

        {/* MENU MOBILE OVERLAY - adapté à la palette */}
        <div className={`fixed inset-0 bg-[#2C2825] z-[105] flex flex-col items-center justify-center transition-transform duration-700 ease-in-out md:hidden ${isMenuOpen ? "translate-x-0" : "translate-x-full"}`}>
          <div className="flex flex-col items-center space-y-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={`text-3xl font-serif italic tracking-widest ${
                  isActive(link.path) ? "text-[#D4B595]" : "text-[#E5DCD3]/60"
                }`}
              >
                {link.name}
              </Link>
            ))}
            <div className="pt-10 border-t border-[#D4B595]/20 w-32 flex justify-center">
              <Link 
                to="/admin" 
                className="text-[10px] uppercase tracking-[0.3em] text-[#D4B595]"
              >
                Accès Privé
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navbar;