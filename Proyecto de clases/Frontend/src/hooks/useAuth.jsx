import { useContext } from "react"
import { AuthContext } from "../Context/AuthContext"

/* 
    Atajo para consumir la sesion desde cualquier componente:
    const { user, isAuthenticated, iniciarSesion, cerrarSesion } = useAuth()
*/
export default function useAuth (){
    const contexto = useContext(AuthContext)

    if(!contexto){
        throw new Error('useAuth debe usarse dentro de <AuthContextProvider>')
    }

    return contexto
}
