import React, { useState } from 'react'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
export default function LoginScreen() {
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