import React,{useState,createContext} from 'react'
import CounterChild from './CounterChild'

export const counterContext = createContext();
const CounterParent = () => {
     const [count,setCount] = useState(0);

    const increase = () => {
        setCount(count + 1);
    };

    const decrease = () => {
        setCount(count - 1);
    };

    const reset = () => {
        setCount(0);
    };

  return (
    <div>
         <counterContext.Provider value={{count,increase,decrease,reset}}>
            <CounterChild />
        </counterContext.Provider>
    </div>
  )
}

export default CounterParent