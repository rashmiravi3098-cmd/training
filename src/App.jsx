
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import './App.css'
{/*import Day1 from './components/Day1'
import PropsParent from './components/PropsParent'
import UseStateHook from './components/UseStateHook'
import Routing from './components/Routing'
import UseParamsHook from './components/UseParamsHook'
import UseLocationHook from './components/UseLocationHook'
import Forms from './components/Forms'
import StorageHandling from './components/StorageHandling'
import UseEffectHook from './components/UseEffectHook'
import API from './components/API'
import ContextParent from './components/ContextParent'
import AuthenParent from './components/AuthenParent'
import LanguageParent from './components/LanguageParent'
import CartParent from './components/CartParent'*/}
import CounterParent from './components/CounterParent'

function App() {

  return (
    <>
      {/* <Day1 /> 
          <UseStateHook /> 
          <PropsParent />*/}
      <BrowserRouter>
      <Routes>
      {/*<Route path='/usestate' element={<UseStateHook />}></Route>
      <Route path='' element={<Routing />}></Route>
      <Route path='/props' element={<PropsParent />}></Route>
      <Route path='/day1' element={<Day1 />}></Route>
      <Route path='/useparams/:id' element={<UseParamsHook />}></Route>
      <Route path='/uselocation' element={<UseLocationHook />}></Route>
      <Route path='/form' element={<Forms />}></Route>
      <Route path='/storage' element={<StorageHandling />}></Route>
      <Route path='/useeffect' element={<UseEffectHook />}></Route>
      <Route path='/api' element={<API />}></Route>
      <Route path='/contextparent' element={<ContextParent/>}></Route>
      <Route path='/authenparent' element={<AuthenParent/>}></Route>
      <Route path='/languageparent' element={<LanguageParent/>}></Route>
      <Route path='/cartparent' element={<CartParent/>}></Route>*/}
      <Route path='/counterparent' element={<CounterParent/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
