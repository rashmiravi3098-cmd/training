import React,{useState,createContext} from 'react'
import LanguageChild from './LanguageChild';

export const LanguageContext = createContext();
const LanguageParent = () => {
    const [language,setLanguage] = useState("English");
  return (
    <div>
        <LanguageContext.Provider value={{language,setLanguage}}>
                <LanguageChild/>
            </LanguageContext.Provider>
    </div>
  )
}

export default LanguageParent