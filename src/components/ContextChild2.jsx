import React,{useContext} from 'react'
import { ThemeContext } from './ContextParent';

const ContextChild2 = () => {
    const { theme,toggleTheme } = useContext(ThemeContext);

  return (
    <div style={{backgroundColor:theme === "light" ? "white" : "black",
                 
                 height:"100vh",
                 textAlign:"center",
                 padding:"30px"
            }}>
            <h1 style={{color:theme === "light" ? "black" : "white",}}>{theme}</h1>

            <button onClick={toggleTheme}>
                Change Theme
            </button>

    </div>
  )
}

export default ContextChild2