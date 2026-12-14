import React, { useState } from 'react'
import useForm from '../../hooks/useForm'
import { register } from '../../services/authService'

export default function RegisterScreen() {

    const {formState, onChangeInput} = useForm({
        name: '',
        email: '',
        password: ''
    })

    const [loading, setLoading] = useState(false)
    const [response, setResponse] = useState(null)


    async function registerUser (){
        setLoading(true)
        const data = await register(formState.name, formState.email, formState.password)
        setLoading(false)
        setResponse(data)
    }

    function handleSubmitRegister (event){

        //Los formularios por defecto recargan la pagina al enviarse
        event.preventDefault()

        registerUser()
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
                    loading 
                    ? <button>Cargando</button>
                    : <button type='input'>Registrarme</button>
                }
                
            </form>
        </div>
    )
}
