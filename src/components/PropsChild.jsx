import React from 'react'

// function PropsChild(props) {
    // console.log(props);

    function PropsChild({user,pd}){
    
  return (
    <div>PropsChild
        {/* <h1>{props.user}</h1>
        <h2>{props.pd}</h2> */}

        <h1>{user}</h1>
        <h2>{pd}</h2>
    </div>
  )
}

export default PropsChild