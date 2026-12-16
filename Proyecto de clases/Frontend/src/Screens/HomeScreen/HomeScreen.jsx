import React from 'react'
import { useNavigate } from 'react-router'
import useAuth from '../../hooks/useAuth'

export default function HomeScreen() {
    const navigate = useNavigate()
    const { user, cerrarSesion } = useAuth()

    function handleCerrarSesion (){
        cerrarSesion()
        navigate('/login')
    }

    return (
        <div>
            <h1>Bienvenido a Slack, {user?.nombre}!</h1>
            <p>Email: {user?.email}</p>
            <p>Id de usuario: {user?.id}</p>
            <button onClick={handleCerrarSesion}>Cerrar sesión</button>
        </div>
    )
}
