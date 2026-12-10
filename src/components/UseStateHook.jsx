import React, { useState } from 'react'
import Routing from './Routing';

function UseStateHook() {
    // hooks: it is like a predefined fn which is used to manages the states and lifecycles 
    // useState => it is a state management hook.
    // syntax: const [state, setState] = useState(initialValue)
    // state => which holds the value
    // setState => it is setter function to update the state value
    // useState => keyword

    const [num, setNum] = useState(90)
    const [text, setText] = useState("")
    const [reverse, setReverse] = useState()

    // setNum(100) it leads to an error(too many renders)
    console.log("rendering..");
    function handleChange(e){
        // console.log(e);
        
        setText(e.target.value)
    }

    function handleInput(){
        let rev = ""
        for(let i=text.length-1;i>=0;i--){
            rev= rev+text[i]

        }
        setReverse(rev)

    }

  return (
    <div>UseStateHook
        <Routing />
        <h1>{num}</h1>
        { reverse && 
        <div>
        <h1> Original String: {text}</h1>
        <h1>Reversed String: {reverse}</h1>
        </div>
        }
        <button onClick={() => setNum(100)} >click</button>
        <input type='text' onChange={handleChange}></input>
        <button onClick={handleInput}>reverse string</button>

    </div>
  )
}

export default UseStateHook

// keerthi@gtcollege.in