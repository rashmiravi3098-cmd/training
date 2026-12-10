import React from 'react'
import { useParams } from 'react-router-dom'

function UseParamsHook() {

    let {id} = useParams()
  return (
    <div>UseParamsHook
        <h1>{id}</h1>
    </div>
  )
}

export default UseParamsHook