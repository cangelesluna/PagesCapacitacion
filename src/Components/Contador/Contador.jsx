// Importa React (para usar JSX) y el hook useState (para manejar estado en componentes funcionales)
import {React, useState} from 'react'

// Exporta un componente funcional llamado Contador
export const Contador = () => {

    // Declara una variable de estado 'count' inicializada en 0 y su actualizador 'setCount'
    // useState(0) devuelve un arreglo [valorActual, funcionParaActualizar]
    const [count, setCount] = useState(0);

  // Lo que el componente renderiza en pantalla
  return (
    <>
        {/* Muestra el valor actual del contador en un párrafo */}
        <p>Valor : {count}</p>

        {/* Botón que, al hacer clic, incrementa en 1 el valor de 'count' */}
        <button onClick={() => setCount(count + 1)} > 
            Aumentar 
        </button>
    </>
  )
}
