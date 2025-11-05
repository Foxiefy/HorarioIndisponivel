import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import { use } from 'react'

function App() {
  const [horarios, setHorarios] = useState([])
  const [selecionado, setSelecionado] = useState(null)

  useffect(() => {
    fetch('http://localhost:3000/horarios')
      .then(res => res.json())
      .then(data => setHorarios(data))
  }, [])
  return (
    <>
   
    </>
  )
}

export default App
