import React, { createContext, useState, useContext, useEffect } from "react";

const ScrollContext = createContext({
  scrollX: 0,
  setScrollX: (x: number) => { }
});

export const ScrollProvider = ({ children }: any) => {
  const [scrollX, setScrollX] = useState(0);

  return (
    <ScrollContext.Provider value={{ scrollX: scrollX, setScrollX: setScrollX }}>
      {children}
    </ScrollContext.Provider>
  );
};

export const useScroll = () => useContext(ScrollContext);