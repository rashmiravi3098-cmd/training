import React from 'react'
import { useLocation } from 'react-router-dom'

function UseLocationHook() {

    let loc = useLocation()
    console.log(loc);
    

  return (
    <div>UseLocationHook</div>
  )
}

export default UseLocationHook