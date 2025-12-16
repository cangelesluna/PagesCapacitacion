// Importa la función principal para inicializar una app de Firebase
import { initializeApp } from "firebase/app";
// Importa el cliente de Firestore (base de datos NoSQL de Firebase)
import { getFirestore } from "firebase/firestore";
// Importa el módulo de autenticación y el proveedor de Google
import { getAuth, GoogleAuthProvider } from "firebase/auth";

// --- Configuración de tu proyecto Firebase ---

// Objeto de configuración generado por Firebase; identifica tu proyecto en el cliente
const firebaseConfig = {
  apiKey: "AIzaSyDd2CyhGkPEGctcKMWYep5JEl-pUptHm90",              // Clave pública para usar los servicios del proyecto (no es secreta en apps web)
  authDomain: "capacitacionu4.firebaseapp.com",                   // Dominio autorizado para flujos de autenticación
  projectId: "capacitacionu4",                                    // ID único del proyecto en Firebase/Google Cloud
  storageBucket: "capacitacionu4.firebasestorage.app",            // Bucket de Cloud Storage asociado (para archivos)
  messagingSenderId: "144829982319",                              // ID del remitente para Cloud Messaging (notificaciones)
  appId: "1:144829982319:web:a2f5207349278f87abcf9a"              // Identificador de la aplicación (varía por plataforma)
};

// Inicializa la app de Firebase con la configuración anterior y devuelve una instancia de la app
const app = initializeApp(firebaseConfig);

// Crea y exporta una instancia de Firestore ligada a esta app (la usarás para leer/escribir datos)
export const db = getFirestore(app);

// Crea y exporta una instancia del servicio de Autenticación ligada a esta app (login, registro, etc.)
export const auth = getAuth(app);

// Crea y exporta un proveedor de autenticación de Google para usar en signInWithPopup/signInWithRedirect
export const googleProvider = new GoogleAuthProvider();
