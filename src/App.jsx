import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <h1>Franziska</h1>
    <h2>Stude</h2>
<div>
  <h2>Aficiones:</h2>
    <ol>
      <li>Programar</li>
      <li>Viajar</li>
      <li>Mundo culinario</li>
      <li>Arte</li>
      <li>Musica</li>
    </ol>
    <img src="/imagen_bonita.avif" className="logo" alt="Imagen bonita"/>

    <p>
          Ir a <a href="https://www.google.com" target="_blank" rel="noopener noreferrer">Google</a>
    </p>
</div>
    </>
  )
}

export default App
