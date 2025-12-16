// Importa React para poder usar JSX en este componente
import React from "react";

// Declara el componente funcional PersonaItem que recibe props (name, age, description)
const PersonaItem = (props) => {
    // Retorna el JSX que se mostrará en pantalla
    return (
        // Contenedor visual con padding, degradado suave, bordes redondeados y sombra (Tailwind CSS)
        <div className="p-5 bg-gradient-to-br from-white to-gray-50 rounded-xl shadow-sm hover:shadow-lg transition-all duration-300 border border-gray-200">
            {/* Título que muestra el nombre; tipografía más grande y seminegrita */}
            <h2 className="text-xl font-semibold text-gray-800 mb-2">Nombre: {props.name}</h2>
            {/* Párrafo con la edad; color de texto gris medio y pequeño espacio inferior */}
            <p className="text-gray-600 mb-1">Edad: {props.age}</p>
            {/* Párrafo con la descripción; color gris más claro y tamaño de fuente pequeño */}
            <p className="text-gray-500 text-sm">Descripción: {props.description}</p>
        </div>
    );
}

// Exporta el componente como predeterminado para poder usarlo en otros archivos
export default PersonaItem;
