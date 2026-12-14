import React, { useState } from 'react'
import useForm from '../../hooks/useForm'

export default function RegisterScreen() {

    const {formState, onChangeInput} = useForm({
        name: '',
        email: '',
        password: ''
    })

    console.log(formState)
    return (
        <div>
            <h1>Registrate en nuestra app</h1>
            <form>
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
                <button type='input'>Iniciar sesion</button>
            </form>
        </div>
    )
}
