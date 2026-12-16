import React, { useState } from 'react'
import useForm from '../../hooks/useForm'
import { register } from '../../services/authService'
import useRequest from '../../hooks/useRequest'
import { useNavigate } from 'react-router'


export default function RegisterScreen() {
    const navigate = useNavigate()

    const {formState, onChangeInput} = useForm({
        name: '',
        email: '',
        password: ''
    })

    const {loading, response, error, sendRequest} = useRequest()

    function handleSubmitRegister (event){
        event.preventDefault()

        sendRequest(
            () => {
                return register(formState.name, formState.email, formState.password)
            }
        )
    }   

    if(response && response.ok){
        setTimeout(
            () => {
                navigate('/login')

            },
            2000
        )
    }
    return (
        <div>
            <h1>Registrate en nuestra app</h1>
            <form onSubmit={handleSubmitRegister}>
                <div>
                    <label htmlFor="name">Ingrese su nombre:</label>
                    <input 
                        type="text" 
                        id='name' 
                        name='name' 
                        value={formState.name}
                        onChange={onChangeInput}
                    />
                </div>
                <div>
                    <label htmlFor="email">Ingrese su email:</label>
                    <input 
                        type="email" 
                        id='email' 
                        name='email' 
                        value={formState.email}
                        onChange={onChangeInput}
                    />
                </div>
                <div>
                    <label htmlFor="password">Ingrese su contraseña:</label>
                    <input 
                        type="password" 
                        id='password' 
                        name='password' 
                        value={formState.password}
                        onChange={onChangeInput}
                    />
                </div>
                {
                    response && !loading && <span>Registrado exitosamente!</span>
                }
                {
                    error && !loading && <span>Error: {error}</span>
                }

                {
                    loading 
                    ? <button disabled>Cargando</button>
                    : <button type='input'>Registrarme</button>
                }
                
            </form>
        </div>
    )
}
