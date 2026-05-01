import { useState } from "react";
import './App.css';

function App() {

  // 🔹 Contador
  const [contador, setContador] = useState(0);

  // 🔹 Suma
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

  return (
    <div className="App">
      <h1>Actividad React</h1>

      {/* 🔸 CONTADOR */}
      <h2>Contador: {contador}</h2>
      <button onClick={() => setContador(contador + 1)}>
        Incrementar
      </button>
      <button onClick={() => setContador(contador - 1)}>
        Decrementar
      </button>

      <hr />

      {/* 🔸 SUMA */}
      <h2>Sumadora</h2>

      <input
        type="number"
        placeholder="Número 1"
        value={num1}
        onChange={(e) => setNum1(e.target.value)}
      />

      <input
        type="number"
        placeholder="Número 2"
        value={num2}
        onChange={(e) => setNum2(e.target.value)}
      />

      <h3>Resultado: {Number(num1) + Number(num2)}</h3>
    </div>
  );
}

export default App;