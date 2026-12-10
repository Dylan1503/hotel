import React, { createContext, useContext, useEffect, useState } from "react";
import { getHotelConfig } from "../services/hotelService";

const DEFAULT_CONFIG = {
  nom: "Clos des Rêves",
  adresse: "123 Rue de l'Hôtel, Isoraka, Antananarivo 101, Madagascar",
  latitude: -18.9136,
  longitude: 47.5361,
  email: "contact@closdesreves.com",
  telephone: "+261 34 00 000 00",
};

const HotelConfigContext = createContext({ config: DEFAULT_CONFIG, refresh: () => {} });

export const HotelConfigProvider = ({ children }) => {
  const [config, setConfig] = useState(DEFAULT_CONFIG);

  const refresh = async () => {
    try {
      const data = await getHotelConfig();
      if (data) setConfig(data);
    } catch (err) {
      console.error("Impossible de charger la configuration de l'hôtel:", err.message);
    }
  };

  useEffect(() => {
    refresh();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <HotelConfigContext.Provider value={{ config, refresh }}>
      {children}
    </HotelConfigContext.Provider>
  );
};

export const useHotelConfig = () => useContext(HotelConfigContext);
