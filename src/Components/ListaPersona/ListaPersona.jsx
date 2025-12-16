// Importa React para poder usar JSX en este archivo
import React from "react";
// Importa el componente que renderiza cada persona individual
import PersonaItem from "../PersonaItem/PersonaItem.jsx";

// Declara el componente funcional ListaPersona que recibe la prop 'Lista'
const ListaPersona = ({Lista}) => {
    // Devuelve el JSX que se renderizará
    return (
        // Contenedor con grid responsive usando clases de Tailwind (1 col, luego 2, luego 3)
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 p-2">
            { /* Recorre el arreglo 'Lista' y para cada elemento 'persona' renderiza un PersonaItem */ }
            {Lista.map((persona)=>{ // usa map para transformar cada objeto persona en un componente
                // Retorna el componente PersonaItem por cada persona con sus props correspondientes
                return <PersonaItem 
                    key={persona.id} // 'key' único para ayudar a React a identificar cada elemento
                    name={persona.name} // Prop 'name' con el nombre de la persona
                    age={persona.age} // Prop 'age' con la edad de la persona
                    description={persona.description} // Prop 'description' con la descripción de la persona
                />
            })}
        </div> // Cierra el contenedor del grid
    ) // Cierra el return
}; // Cierra la definición del componente ListaPersona

// Exporta el componente como predeterminado para poder importarlo en otros archivos
export default ListaPersona;
