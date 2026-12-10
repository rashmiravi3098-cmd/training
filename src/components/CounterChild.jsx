import React,{useContext} from 'react'
import { counterContext } from './CounterParent'

const CounterChild = () => {
    const {count,increase,decrease,reset} = useContext(counterContext);
  return (
    <div>
          <h2>Counter App</h2>

          <h1>Count:{count}</h1>

          <button onClick={increase}>Increase</button>

          <button onClick={decrease}>Decrease</button>

          <button onClick={reset}>Reset</button>
    </div>
  )
}

export default CounterChild