import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() { 
  
  let [counter, setcounter] =useState(15)
  
   const addvalue=()=>{
    counter=counter+1
    setcounter(counter)
   }
const removevalue=()=>{
  setcounter(counter-1)
}



  return (
    <>
    <h1> counter {counter}</h1>
    <button onClick={addvalue}>add value</button>
    <br/>
    <button onClick={removevalue}>remove value</button>
    </>
  )
}

export default App
