import React from 'react'
import { AuthenContext } from './AuthenParent'
import { useContext } from 'react'

const AuthenChild = () => {
    const { isLoggedIn,login,logout } = useContext(AuthenContext);
  return (
    <div style={{textAlign:"center",
                  padding:"30px"}}>

            {isLoggedIn ? (
                <>
                    <h1>Welcome User!</h1>
                    <button onClick={logout}>Logout</button>
                </>
            ) : (
                <>
                    <h1>Please Login</h1>
                    <button onClick={login}>Login</button>
                </>
            )}

    </div>
  )
}

export default AuthenChild