import React, { useEffect, useState } from 'react'

function UseEffectHook() {
    // it is used to manages the side effects or life cycle
    // syntax: useEffect(function,[])
    // [] => the fn inside the useEffect will execute at initial rendering
    // [state] => whenwver the state gets updated the fn inside the useEffect will run
    // without [] => the fn inside the useEffect will run at every rendering

    const [count, setCount] = useState(0)
    const [isClick, setIsClick] = useState(false)

    console.log("rendering...");

    useEffect(() => {
        console.log("useEffect running...");
        if(count===10000){
            return
        }
        if(isClick){
        setTimeout(() => {
             setCount(count+1)
            
        }, 1000);
    }
        
    },[count,isClick])
    

  return (
    <div>UseEffectHook
        <button onClick={() => setCount(count+1)}>count</button>
        <button onClick={() => setIsClick(!isClick)}>click</button>
        <h1>{count}--{isClick.toString()}</h1>
    </div>
  )
}

export default UseEffectHook

// stop watch
