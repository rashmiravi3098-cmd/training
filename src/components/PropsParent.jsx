import React, { useState } from 'react'
import PropsChild from './PropsChild'
import DefaultChild from './DefaultChild'

function PropsParent() {
    const [user, setUser] = useState("user1")
    const [pwd, setPwd] = useState("12345")
  return (
    <div>PropsParent
        <PropsChild user={user} pd={pwd} />
        <DefaultChild>
            <h1>heading</h1>
        </DefaultChild>
        <DefaultChild>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Facere eveniet, inventore porro quo sit aut laboriosam tempore enim debitis impedi
                t eos ut, aspernatur eligendi consequatur quis odit et est suscipit.</p>
        </DefaultChild>
        <DefaultChild>
            <button>click</button>
        </DefaultChild>
    </div>
  )
}

export default PropsParent