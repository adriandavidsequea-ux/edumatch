import { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export function AppProvider({ children }) {
  const [role, setRole] = useState(null);
  const [formData, setFormData] = useState({});

  return (
    <AppContext.Provider value={{ role, setRole, formData, setFormData }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}