import './App.css'
import Home from './pages/home/Home'
import Tarefa from './pages/tarefa/Tarefa'

function App() {

  return (
    <>
        <Home titulo="Bem-vindo ao React" texto="Este é um exemplo simples de componente em React." />
        <Tarefa />
    </>
  )
}

export default App
