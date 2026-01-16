import { createContext, useContext, useState } from "react";

const ConfiguratorContext = createContext();

export const ConfiguratorProvider = ({ children }) => {
  const [tableWidth, setTableWidth] = useState(100);
  const [legs, setLegs] = useState(1);
  const [legsColor, setLegsColor] = useState("#ECECEC");

  return (
    <ConfiguratorContext.Provider
      value={{
        tableWidth,
        setTableWidth,
        legs,
        setLegs,
        legsColor,
        setLegsColor,
      }}
    >
      {children}
    </ConfiguratorContext.Provider>
  );
};

export const useConfigurator = () => {
  const context = useContext(ConfiguratorContext);
  if (!context) {
    throw new Error("useConfigurator must be used within ConfiguratorProvider");
  }
  return context;
};
