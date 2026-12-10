import React,{useContext} from 'react'
import { LanguageContext } from './LanguageParent'

const LanguageChild = () => {
    const { language,setLanguage } = useContext(LanguageContext);

    const messages = {
        English:"Welcome!",
        Tamil:"வரவேற்கிறோம்!",
        Hindi:"स्वागत है!"
    };

  return (
    <div style={{textAlign:"center",
                 padding:"30px"}}>

            <h2>Select Language</h2>

            <select value={language} onChange={(e) => setLanguage(e.target.value)}>
                <option value="English">English</option>
                <option value="Tamil">Tamil</option>
                <option value="Hindi">Hindi</option>
            </select>

            <h1>{messages[language]}</h1>
    </div>
  )
}

export default LanguageChild