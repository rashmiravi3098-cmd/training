import React,{useState,createContext} from 'react'
import AuthenChild from './AuthenChild';

export const AuthenContext = createContext();
const AuthenParent = () => {
    const [isLoggedIn,setIsLoggedIn] = useState(false);

    const login = () => {
        setIsLoggedIn(true);
    };

    const logout = () => {
        setIsLoggedIn(false);
    };
  return (
    <div>
        <AuthenContext.Provider value={{ isLoggedIn, login, logout }}>
                <AuthenChild />
            </AuthenContext.Provider>
    </div>
  )
}

export default AuthenParent