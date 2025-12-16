// Importa los hooks useState y useEffect desde React
import { useState, useEffect } from "react";
// Importa el componente que muestra la lista de personas/alumnos
import ListaPersona from "./Components/ListaPersona/ListaPersona.jsx";
// Importa la instancia de autenticación de Firebase ya configurada
import {auth} from "./Firebase/firebase.js"
// Importa el componente de autenticación (login/logout, etc.)
import Auth from "./Components/Auth/Auth.jsx"
// Importa el listener para cambios de estado de autenticación de Firebase
import { onAuthStateChanged } from "firebase/auth";


// Declara el componente principal de la app
function App() {
  // Estado inicial con algunos alumnos de ejemplo
  const [listaPersonas, setListaPersonas] = useState([
    { id: 1, name: "María López", age: 22, description: "Estudiante de Desarrollo Web" }, // Alumna 1
    { id: 2, name: "Carlos Pérez", age: 25, description: "Apasionado por la programación y el diseño" }, // Alumno 2
    { id: 3, name: "Ana Torres", age: 20, description: "Interesada en la inteligencia artificial" }, // Alumna 3
    { id: 4, name: "Luis García", age: 23, description: "Fan del desarrollo Frontend con React" }, // Alumno 4
  ]); // Cierra el estado de listaPersonas


  console.log(auth); // Muestra en consola la instancia de auth para depuración


  // Estados para controlar los inputs del formulario (nombre, edad, descripción)
  const [nombre, setNombre] = useState(""); // Estado del campo "Nombre"
  const [edad, setEdad] = useState(""); // Estado del campo "Edad"
  const [descripcion, setDescripcion] = useState(""); // Estado del campo "Descripción"
  const[user,setUser] =useState(null); // Estado para guardar el usuario autenticado (o null si no autenticado)

  // Función manejadora para agregar un nuevo alumno a la lista
  const agregarAlumno = (e) => { // Recibe el evento de submit del formulario
    e.preventDefault(); // Previene el refresco de la página por el submit

    const nuevoAlumno = { // Construye el objeto del nuevo alumno
      id: listaPersonas.length + 1, // Genera un id simple basado en la longitud actual
      name: nombre, // Toma el nombre del estado
      age: parseInt(edad), // Convierte la edad de string a número entero
      description: descripcion, // Toma la descripción del estado
    }; // Cierra el objeto nuevoAlumno

    setListaPersonas([...listaPersonas, nuevoAlumno]); // Agrega el nuevo alumno a la lista existente
    setNombre(""); // Resetea el input de nombre
    setEdad(""); // Resetea el input de edad
    setDescripcion(""); // Resetea el input de descripción
  }; // Cierra la función agregarAlumno

  useEffect(() => { // Efecto que se ejecuta al montar el componente
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => { // Se suscribe a cambios de autenticación
      setUser(currentUser); // Actualiza el estado 'user' con el usuario actual (o null)
    }); // Cierra la suscripción

    // Limpieza del listener al desmontar el componente
    return () => unsubscribe(); // Devuelve la función de desuscripción para evitar fugas de memoria
  }, []); // Arreglo de dependencias vacío: se ejecuta una sola vez al montar


  // JSX que define lo que se renderiza en pantalla
  return ( // Devuelve la UI del componente
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-4 gap-8"> {/* Contenedor principal con estilos Tailwind */}
      <Auth/> {/* Renderiza el componente de autenticación (login/logout) */}
      {user ? ( /* Si hay usuario autenticado, muestra el formulario y la lista */
        <> {/* Fragmento para agrupar elementos sin crear un nodo extra */}
          <form 
            onSubmit={agregarAlumno}  /* Asigna la función para manejar el submit */
            className="w-full max-w-3xl flex flex-col gap-3" /* Estilos del formulario con Tailwind */
          >
            <h2 className="text-lg font-semibold text-gray-700">Agregar Alumno</h2> {/* Título del formulario */}
            <input
              type="text" /* Tipo de input: texto */
              placeholder="Nombre" /* Texto guía dentro del input */
              value={nombre} /* Enlaza el valor al estado 'nombre' */
              onChange={(e) => setNombre(e.target.value)} /* Actualiza el estado al escribir */
              className="border p-2 rounded-md" /* Estilos del input */
              required /* Campo obligatorio */
            /> {/* Cierra input de Nombre */}
            <input
              type="number" /* Tipo de input: número */
              placeholder="Edad" /* Texto guía para la edad */
              value={edad} /* Enlaza el valor al estado 'edad' */
              onChange={(e) => setEdad(e.target.value)} /* Actualiza el estado al escribir */
              className="border p-2 rounded-md" /* Estilos del input */
              required /* Campo obligatorio */
            /> {/* Cierra input de Edad */}
            <input
              type="text" /* Tipo de input: texto */
              placeholder="Descripción" /* Texto guía para la descripción */
              value={descripcion} /* Enlaza el valor al estado 'descripcion' */
              onChange={(e) => setDescripcion(e.target.value)} /* Actualiza el estado al escribir */
              className="border p-2 rounded-md" /* Estilos del input */
              required /* Campo obligatorio */
            /> {/* Cierra input de Descripción */}
            <button 
              type="submit"  /* Define que el botón envía el formulario */
              className="bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 w-fit" /* Estilos del botón */
            >
              Agregar Alumno {/* Texto del botón */}
            </button> {/* Cierra botón */}
          </form> {/* Cierra formulario */}

          {/* Lista de alumnos */}
          <div className="w-full max-w-5xl"> {/* Contenedor de la lista con ancho máximo */}
            <ListaPersona Lista={listaPersonas} /> {/* Renderiza la lista pasando la data por props */}
          </div> {/* Cierra contenedor de la lista */}
        </> /* Cierra Fragmento */

      ) : ( /* Si NO hay usuario autenticado, muestra un mensaje informativo */

        <> {/* Fragmento para agrupar sin nodo extra */}
          <p>Inicia sesion para acceder a la lista de alumenos</p> {/* Mensaje para usuarios no autenticados */}
        </> /* Cierra Fragmento */

      )} {/* Cierra el condicional de autenticación */}
    </div> /* Cierra el contenedor principal */
  ); // Cierra el return
} // Cierra el componente App

export default App; // Exporta el componente por defecto para poder importarlo en otros archivos
