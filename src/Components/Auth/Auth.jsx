// Importa React para poder usar JSX
import React from 'react'
// Importa el hook useState para manejar estados locales
import {useState} from 'react'
// Importa funciones de Firebase Auth: registro, login con email/clave, popup (Google), y logout
import {  createUserWithEmailAndPassword,signInWithEmailAndPassword,signInWithPopup ,signOut} from 'firebase/auth';    
// Importa la instancia de autenticación y el proveedor de Google configurados en tu proyecto
import { auth, googleProvider } from '../../Firebase/firebase';

// Declara el componente funcional Auth
const Auth = () => {

  // Estado controlado para el campo de email
  const[email,setEmail] =useState("");
  // Estado controlado para el campo de contraseña
  const[password, setPassword]=useState("");
  // Estado local para guardar el usuario autenticado (opcional si usas onAuthStateChanged en el padre)
  const[user,setUser] =useState(null);

  // Función asíncrona para registrar un usuario con email y contraseña
  const Register = async() => {
    try{
      // Llama a Firebase para crear el usuario
      const userCredential= await createUserWithEmailAndPassword(auth,email,password)
      // Guarda el usuario retornado por Firebase en el estado local
      setUser(userCredential.user)
      // Notifica éxito
      alert("Registro exitoso")
    } catch(error){
      // Notifica error (el segundo argumento en alert no se muestra; es solo informativo aquí)
      alert("Error de registro", error );
    }
  }

  // Función asíncrona para iniciar sesión con email y contraseña
  const login = async() => {
    try{
      // Llama a Firebase para iniciar sesión
      const userCredential= await signInWithEmailAndPassword(auth,email,password)
      // Guarda el usuario retornado
      setUser(userCredential.user)
      // Notifica éxito
      alert("Sesión iniciada exitosa")
    } catch(error){
      // Notifica error
      alert("Error de inicio de sesion", error );
    }
  }

  // Función asíncrona para iniciar sesión con el popup de Google
  const loginWithGoogle = async() => {
    try{
      // Abre el popup de Google con el proveedor configurado
      const result= await signInWithPopup(auth,googleProvider)
      // Guarda el usuario autenticado por Google
      setUser(result.user)
      // Notifica éxito
      alert("Sesion iniciada con google")
    } catch(error){
      // Notifica error
      alert("Error con googleo", error );
    }
  }

  // Función asíncrona para cerrar sesión
  const logout = async() => {
    // Llama a Firebase para cerrar la sesión actual
    await signOut(auth);
    // Limpia el estado local de usuario
    setUser(null);
  }

  // Devuelve el JSX del componente (UI)
  return (
    <div className='flex flex-col items-center gap-4 p-6 bg-white shadow-md rounded-xl w-full max-w-md'> {/* Contenedor con estilos Tailwind */}
      <h2 className='text-xl font-semibold text-blue-700'>TIT</h2> {/* Título del bloque de autenticación */}
      {user? ( /* Render condicional: si hay usuario autenticado muestra su email y botón de logout */
        <>
          <p className='text-gray-500'>Sesion inciada como {user.email}</p> {/* Muestra el email del usuario */}
          <button className='bg-red-500 text-white-px-4' onClick={logout}>Cerrar Sesion</button> {/* Botón para cerrar sesión */}
        </>
      ):
      ( /* Si NO hay usuario, muestra el formulario de login/registro */
        <>
          <input
            type="email" /* Campo de entrada para el correo */
            placeholder = "Correo electronico" /* Placeholder del input */
            value ={email} /* Enlaza el valor al estado 'email' */
            onChange={(e)=> setEmail(e.target.value)} /* Actualiza el estado con lo escrito */
            className='border p-2 w-full rounded-md' /* Estilos del input con Tailwind */
          />

          <input
            type="password" /* Campo de entrada para la contraseña */
            placeholder = "Contraseña" /* Placeholder del input */
            value ={password} /* Enlaza el valor al estado 'password' */
            onChange={(e)=> setPassword(e.target.value)} /* Actualiza el estado con lo escrito */
            className='border p-2 w-full rounded-md' /* Estilos del input */
          />

          <div> {/* Contenedor de botones de acción */}
            <button onClick={login} className='block p-5'>Iniciar Sesion</button> {/* Dispara login con email/clave */}
            <button onClick={Register}className='block p-5'>Registrarte</button> {/* Dispara registro */}
            <button onClick={loginWithGoogle} className='block p-5'>Iniciar con Google</button> {/* Dispara login con Google */}
          </div>
        </>
      )}
    </div>
  )
}

// Exporta el componente para poder usarlo en otras partes de la app
export default Auth
