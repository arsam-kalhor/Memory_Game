import React, {use, useEffect, useState} from 'react'
import "./App.css";
import Cards from './components/Cards';
export default function App() {
  const [restart , setReStart] = useState(true);
  return (
    <div className="container">
    <div>Memory Game</div>
    <button className='new-game-btn' onClick={() => setReStart(true)}>New Game</button>
    <Cards setRestart={setReStart} restart ={restart}/>
    </div>
  )
}
