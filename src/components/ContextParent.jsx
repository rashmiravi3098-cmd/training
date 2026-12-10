import React,{useState} from 'react'
import { createContext } from 'react';
import ContextChild2 from './ContextChild2';

export const ThemeContext = createContext();
const ContextParent = () => {
    const [theme,setTheme] = useState("light");

    const toggleTheme = () => {
        setTheme(theme === "light" ? "dark":"light");
    };

  return (
    <div>
         <ThemeContext.Provider value={{ theme, toggleTheme }}>
            <ContextChild2/>
        </ThemeContext.Provider>
    </div>
  )
}

export default ContextParent