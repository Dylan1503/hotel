import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { apiFetch } from "../services/apiClient";

const AdminLogin = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showForgotHelp, setShowForgotHelp] = useState(false);

  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const data = await apiFetch("/admin/login", {
        method: "POST",
        body: JSON.stringify({ email, password }),
      });

      localStorage.setItem("token", data.token);
      localStorage.setItem("admin", JSON.stringify(data.admin));
      navigate("/admin/dashboard");
    } catch (err) {
      setError(err.message || "Le serveur ne répond pas.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FBF7F2] text-[#2C2825] antialiased overflow-x-hidden flex flex-col">
      {/* Header avec fond assorti */}
      <header className="p-6 md:p-10 flex justify-between items-center border-b border-[#D4B595]/10">
        <button 
          onClick={() => navigate("/")}
          className="group flex items-center gap-3 text-[9px] md:text-[10px] uppercase tracking-[0.3em] text-[#2C2825]/40 hover:text-[#D4B595] transition-all"
        >
          <span className="text-base md:text-lg transition-transform group-hover:-translate-x-1">←</span> 
          Retour au site
        </button>
        <div className="flex items-center gap-2">
          <span className="w-1.5 h-1.5 bg-[#D4B595] rounded-full animate-pulse"></span>
          <span className="text-[9px] md:text-[11px] uppercase tracking-[0.4em] font-serif italic text-[#2C2825]/30">
            Management Portal
          </span>
        </div>
      </header>

      {/* Motif de fond subtil */}
      <div className="absolute inset-0 opacity-5 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-[#D4B595] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#2C2825] rounded-full blur-3xl"></div>
      </div>

      <div className="flex-1 flex items-center justify-center px-4 md:px-6 py-10 md:py-20 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="w-full max-w-[420px]"
        >
          <div className="bg-white/90 backdrop-blur-sm rounded-3xl shadow-2xl border border-[#D4B595]/10 p-8 md:p-10">
            
            {/* Logo / Titre */}
            <div className="text-center mb-10">
              <div className="flex justify-center mb-4">
                <span className="inline-flex items-center gap-2 bg-[#D4B595]/10 px-4 py-2 rounded-full border border-[#D4B595]/20">
                  <span className="w-2 h-2 bg-[#D4B595] rounded-full"></span>
                  <span className="text-[8px] uppercase tracking-[0.3em] text-[#D4B595]">Accès Privé</span>
                </span>
              </div>
              <h2 className="text-3xl md:text-4xl font-serif italic text-[#2C2825] mb-2">Connexion</h2>
              <div className="w-12 h-[1px] bg-[#D4B595] mx-auto my-4"></div>
              <p className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] text-[#2C2825]/40 font-medium">
                Administration Centrale
              </p>
            </div>

            {/* Message d'erreur */}
            {error && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50/80 backdrop-blur-sm text-red-500 text-[9px] md:text-[10px] uppercase tracking-widest p-4 mb-8 text-center rounded-xl border-l-4 border-red-400 shadow-sm"
              >
                {error}
              </motion.div>
            )}

            <form onSubmit={handleLogin} className="space-y-8">
              <div className="space-y-6">
                {/* Champ Email */}
                <div className="group relative">
                  <div className="absolute -top-2.5 left-4 bg-white px-2 z-10">
                    <span className="text-[7px] md:text-[8px] uppercase tracking-[0.2em] text-[#D4B595] font-bold">
                      Identifiant Email
                    </span>
                  </div>
                  <div className="border border-[#D4B595]/20 rounded-xl p-4 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all bg-white/50">
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                      placeholder="admin@closdesreves.com"
                      className="w-full bg-transparent outline-none text-xs md:text-sm text-[#2C2825] placeholder:text-[#2C2825]/30"
                    />
                  </div>
                </div>

                {/* Champ Mot de passe */}
                <div className="group relative">
                  <div className="absolute -top-2.5 left-4 bg-white px-2 z-10">
                    <span className="text-[7px] md:text-[8px] uppercase tracking-[0.2em] text-[#D4B595] font-bold">
                      Mot de passe
                    </span>
                  </div>
                  <div className="border border-[#D4B595]/20 rounded-xl p-4 focus-within:border-[#D4B595] focus-within:shadow-lg transition-all bg-white/50">
                    <input
                      type="password"
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      required
                      placeholder="••••••••"
                      className="w-full bg-transparent outline-none text-xs md:text-sm text-[#2C2825] placeholder:text-[#2C2825]/30"
                    />
                  </div>
                </div>
              </div>

              {/* Lien mot de passe oublié */}
              <div className="text-right">
                <button
                  type="button"
                  onClick={() => setShowForgotHelp(true)}
                  className="text-[7px] md:text-[8px] uppercase tracking-widest text-[#2C2825]/30 hover:text-[#D4B595] transition-colors"
                >
                  Mot de passe oublié ?
                </button>
                {showForgotHelp && (
                  <p className="mt-3 text-[9px] text-[#2C2825]/60 leading-relaxed text-left bg-[#D4B595]/10 p-4 rounded-xl">
                    La réinitialisation en libre-service n'est pas encore disponible. Contactez un autre administrateur de l'établissement, qui pourra mettre à jour votre accès depuis le serveur.
                  </p>
                )}
              </div>

              {/* Bouton de connexion */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                disabled={isLoading}
                className="w-full py-4 md:py-5 bg-[#D4B595] text-[#2C2825] text-[9px] md:text-[10px] uppercase tracking-[0.4em] font-bold hover:bg-[#2C2825] hover:text-[#E5DCD3] transition-all duration-500 rounded-xl shadow-lg disabled:bg-[#2C2825]/20 disabled:hover:bg-[#2C2825]/20 disabled:hover:text-[#2C2825] relative overflow-hidden group"
              >
                <span className="relative z-10">
                  {isLoading ? (
                    <span className="flex items-center justify-center gap-2">
                      <span className="w-3 h-3 border-2 border-[#2C2825] border-t-transparent rounded-full animate-spin"></span>
                      Vérification...
                    </span>
                  ) : (
                    "Accéder au tableau de bord"
                  )}
                </span>
                {/* Effet de brillance au survol */}
                <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></span>
              </motion.button>
            </form>

            {/* Footer du formulaire */}
            <div className="mt-8 text-center">
              <p className="text-[7px] md:text-[8px] uppercase tracking-widest text-[#2C2825]/20">
                © Clos des Rêves • Accès réservé au personnel
              </p>
            </div>
          </div>

          {/* Badge de sécurité */}
          <div className="flex justify-center mt-6 gap-4">
            <span className="text-[6px] md:text-[7px] uppercase tracking-widest text-[#2C2825]/20 flex items-center gap-1">
              <span className="w-1 h-1 bg-[#D4B595]/30 rounded-full"></span>
              Connexion sécurisée
            </span>
            <span className="text-[6px] md:text-[7px] uppercase tracking-widest text-[#2C2825]/20 flex items-center gap-1">
              <span className="w-1 h-1 bg-[#D4B595]/30 rounded-full"></span>
              SSL Encrypted
            </span>
          </div>
        </motion.div>
      </div>

      <style>{`
        @keyframes fade-in-up {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in-up {
          animation: fade-in-up 1s forwards ease-out;
        }
      `}</style>
    </div>
  );
};

export default AdminLogin;