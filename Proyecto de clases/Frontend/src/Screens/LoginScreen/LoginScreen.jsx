import React, { useEffect, useState } from 'react'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { useNavigate } from 'react-router'
export default function LoginScreen() {
    const navigate = useNavigate()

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
    if(response && response.ok){
        /* 
        Localstorage es una tabla clave valor que permite guardar strings
        La ventaja es que al quedar guardada en el navegador, el navegador memoriza las claves guardadas por cada pagina incluso aunque recargamos la pagina
        */
        localStorage.setItem('access_token', response.data.access_token)
        //Redirecciona a home
        navigate('/home')
    }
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