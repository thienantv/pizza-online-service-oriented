import React, { createContext, useState } from 'react';

export const AuthModalContext = createContext();

export const AuthModalProvider = ({ children }) => {
  const [modalMode, setModalMode] = useState(null); // 'login', 'register', or null

  return (
    <AuthModalContext.Provider value={{ modalMode, setModalMode }}>
      {children}
    </AuthModalContext.Provider>
  );
};
