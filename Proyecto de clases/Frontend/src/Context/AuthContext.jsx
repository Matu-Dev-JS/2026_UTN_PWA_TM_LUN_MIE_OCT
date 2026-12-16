import { createContext, useState } from "react"
import { decodificarToken } from "../utils/tokenUtils"

/* 
    Contexto global de autenticacion.
    Guarda el token de acceso y los datos del usuario con la sesion iniciada
    (id, nombre y email) para que cualquier componente pueda consultarlos
    sin leer localStorage ni decodificar el token por su cuenta.
*/
export const AuthContext = createContext()

const ACCESS_TOKEN_NOMBRE = 'access_token'

/* 
    Al recargar la pagina el estado de React se pierde,
    por eso reconstruimos la sesion a partir de lo guardado en localStorage
*/
function leerSesionGuardada (){
    const access_token = localStorage.getItem(ACCESS_TOKEN_NOMBRE)

    if(!access_token){
        return { access_token: null, user: null }
    }

    const datos = decodificarToken(access_token)

    //Si el token no se puede leer lo descartamos para no dejar basura guardada
    if(!datos){
        localStorage.removeItem(ACCESS_TOKEN_NOMBRE)
        return { access_token: null, user: null }
    }

    return {
        access_token,
        user: {
            id: datos.id,
            nombre: datos.nombre,
            email: datos.email
        }
    }
}

export function AuthContextProvider ({children}){
    /* useState con funcion: solo lee localStorage la primera vez que se monta el provider */
    const [sesion, setSesion] = useState(leerSesionGuardada)

    /* Se llama despues de un login exitoso */
    function iniciarSesion (access_token){
        localStorage.setItem(ACCESS_TOKEN_NOMBRE, access_token)

        const datos = decodificarToken(access_token)

        setSesion({
            access_token,
            user: datos
                ? { id: datos.id, nombre: datos.nombre, email: datos.email }
                : null
        })
    }

    /* Se llama cuando el usuario cierra sesion */
    function cerrarSesion (){
        localStorage.removeItem(ACCESS_TOKEN_NOMBRE)
        setSesion({ access_token: null, user: null })
    }

    const value = {
        access_token: sesion.access_token,
        user: sesion.user,
        isAuthenticated: Boolean(sesion.access_token),
        iniciarSesion,
        cerrarSesion
    }

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    )
}

export default AuthContextProvider
