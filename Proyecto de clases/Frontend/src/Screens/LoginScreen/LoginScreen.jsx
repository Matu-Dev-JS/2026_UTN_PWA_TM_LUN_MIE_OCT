import React, { useState } from 'react'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
export default function LoginScreen() {
    const { formState, onChangeInput } = useForm({
        email: '',
        password: ''
    })
    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)
    const [error, setError] = useState(null)
    console.log(formState)
    async function loginUser() {
        try {
            setLoading(true)
            const data = await login(formState.email, formState.password)
            if (!data.ok) {
                throw new Error(data.message)
            }
            setResponse(data)
            setError(null)
        }
        catch (error) {
            setError(error.message)
            setResponse(null)
        }
        finally {
            setLoading(false)
        }
    }
    function handleSubmit(event) {
        event.preventDefault()
        loginUser()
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