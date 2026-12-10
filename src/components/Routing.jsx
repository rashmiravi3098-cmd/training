import React, { useState } from 'react'
import { Link, useNavigate, NavLink } from 'react-router-dom'

function Routing() {
    let nav = useNavigate()
    const [user, setUser] = useState({
      name:"Rashmi",course:"MERN"
    })

    function handleNavigate(){
        nav("/day1")

        // nav("/uselocation",{state:user})
    }

  return (
    <div>Routing
        <NavLink to="/usestate">
        <button>usestate</button>
        </NavLink>
        <Link to="/props">
        <button>props</button>
        </Link>
        <button onClick={handleNavigate}>day1</button>
        <Link to="/useparams/1234">
        <button>use params</button>
        </Link>
        <Link to="/uselocation" state={user}>
        <button>useLocation</button>
        </Link>
    </div>
  )
}

export default Routing
//npm install react-router-dom