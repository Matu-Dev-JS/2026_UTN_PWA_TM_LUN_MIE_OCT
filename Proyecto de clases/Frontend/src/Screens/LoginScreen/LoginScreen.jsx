import React, { useEffect, useState } from 'react'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useAuth from '../../hooks/useAuth'
import { useNavigate } from 'react-router'
export default function LoginScreen() {
    const navigate = useNavigate()
    const { iniciarSesion } = useAuth()

    const { formState, onChangeInput } = useForm({
        email: '',
        password: ''
    })
    
    const {loading, error, response, sendRequest} = useRequest()

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(
            () => {
                return  login(formState.email, formState.password)
            }
        )
    }

    console.log('Estado de respuesta',response)

    useEffect(
        () => {
            if(response && response.ok){
                /* 
                Guardamos el token en localStorage y en el contexto global:
                localStorage lo memoriza el navegador (sobrevive a recargar la pagina)
                y el contexto lo comparten todos los componentes de la app
                */
                iniciarSesion(response.data.access_token)
                //Redirecciona a home
                navigate('/home')
            }
        },
        [response]
    )
    return (
        <div>
            <h1>Iniciar Sesión</h1>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="email">Ingrese su email: </label>
                    <input
                        type="email"
                        id='email'
                        name='email'
                        value={formState.email}
                        onChange={onChangeInput}
                    />
                </div>
                <div>
                    <label htmlFor="password">Ingrese su contraseña: </label>
                    <input
                        type="password"
                        id='password'
                        name='password'
                        value={formState.password}
                        onChange={onChangeInput} 
                    />
                </div>
                {
                    response && !loading && <span>Inicio de sesion exitoso</span>
                }
                {
                    error && !loading && <span>Error: {error}</span>
                }
                {
                    loading
                        ? <button disabled>Cargando</button>
                        : <button type='submit'>Iniciar Sesión</button>
                }

            </form>
        </div>
    )
}