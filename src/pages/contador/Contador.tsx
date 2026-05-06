import { useState } from "react";
import Tarefa from "../tarefa/Tarefa";

function Contador() {

  const [contador, setContador] = useState(0);

  return (
    <div>
      <p>Contador: {contador}</p>
      <button onClick={() => setContador(contador + 1)}>Incrementar</button>
      <Tarefa/>
    </div>
  )
}

export default Contador