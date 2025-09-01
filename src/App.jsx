import { useRef, useState } from 'react'
import './App.css'

const right = {
  animation: "rotateToLeft 2s ease-in-out forwards"

  
}
const left = {
  animation:"rotateToRight 2s ease-in-out forwards"
}


export default function App() {
  const [rotation, setRotation] = useState(left)
  const maskRef = useRef()

  function switchSides() {
    var animationName = maskRef.current.style.animationName
    console.log(animationName);
    if (animationName === 'rotateToLeft') {
      setRotation(left)
    } else {
      setRotation(right)
    }
   

  }

  return (
    <div className='App'>
      <div className='whole'>
        <div className='half'>e</div>
        <div className='half'>e</div>
      </div>
      <div className={`mask`} onClick={switchSides} style={rotation} ref={maskRef}><h1 style={{fontSize:'172px'}}>Welcome!</h1></div>
    </div>
  )
}