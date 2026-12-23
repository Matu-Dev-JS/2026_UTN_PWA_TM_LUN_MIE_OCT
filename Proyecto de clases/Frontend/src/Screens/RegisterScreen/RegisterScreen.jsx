import React, { useEffect } from 'react'
import useForm from '../../hooks/useForm'
import { register } from '../../services/authService'
import useRequest from '../../hooks/useRequest'
import PasswordInput from '../../components/PasswordInput'
import { Link, useNavigate } from 'react-router'
import './RegisterScreen.css'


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

    useEffect(
        () => {
            if(response && response.ok){
                const timer = setTimeout(
                    () => {
                        navigate('/login')
                    },
                    2000
                )

                return () => clearTimeout(timer)
            }
        },
        [response, navigate]
    )

    return (
        <div className="register-screen">
            <main className="register-card">
                <div className="register-brand">
                    <svg
                        className="register-logo"
                        viewBox="0 0 127 127"
                        role="img"
                        aria-label="Slack"
                        focusable="false"
                        xmlns="http://www.w3.org/2000/svg"
                    >
                        <path d="M27.2 80c0 7.3-5.9 13.2-13.2 13.2C6.7 93.2.8 87.3.8 80c0-7.3 5.9-13.2 13.2-13.2h13.2V80zm6.6 0c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2v33c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V80z" fill="#E01E5A" />
                        <path d="M47 27c-7.3 0-13.2-5.9-13.2-13.2C33.8 6.5 39.7.6 47 .6c7.3 0 13.2 5.9 13.2 13.2V27H47zm0 6.7c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H13.9C6.6 60.1.7 54.2.7 46.9c0-7.3 5.9-13.2 13.2-13.2H47z" fill="#36C5F0" />
                        <path d="M99.9 46.9c0-7.3 5.9-13.2 13.2-13.2 7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H99.9V46.9zm-6.6 0c0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V13.8C66.9 6.5 72.8.6 80.1.6c7.3 0 13.2 5.9 13.2 13.2v33.1z" fill="#2EB67D" />
                        <path d="M80.1 99.8c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2-7.3 0-13.2-5.9-13.2-13.2V99.8h13.2zm0-6.6c-7.3 0-13.2-5.9-13.2-13.2 0-7.3 5.9-13.2 13.2-13.2h33.1c7.3 0 13.2 5.9 13.2 13.2 0 7.3-5.9 13.2-13.2 13.2H80.1z" fill="#ECB22E" />
                    </svg>
                    <span className="register-wordmark">Slack</span>
                </div>

                <h1 className="register-title">Crea tu cuenta en Slack</h1>
                <p className="register-subtitle">
                    Te damos la bienvenida. Completá tus datos para empezar.
                </p>

                <form
                    className="register-form"
                    onSubmit={handleSubmitRegister}
                    aria-busy={loading}
                >
                    <div className="register-field">
                        <label className="register-label" htmlFor="name">
                            ¿Cuál es tu nombre?
                        </label>
                        <input
                            className="register-input"
                            type="text"
                            id="name"
                            name="name"
                            value={formState.name}
                            onChange={onChangeInput}
                            autoComplete="name"
                            placeholder="Ej.: Matías Giménez"
                            required
                            disabled={loading}
                            aria-describedby="name-hint"
                        />
                        <p className="register-hint" id="name-hint">
                            Así te van a ver tus compañeros de trabajo.
                        </p>
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="email">
                            ¿Cuál es tu correo electrónico?
                        </label>
                        <input
                            className="register-input"
                            type="email"
                            id="email"
                            name="email"
                            value={formState.email}
                            onChange={onChangeInput}
                            autoComplete="email"
                            placeholder="nombre@empresa.com"
                            required
                            disabled={loading}
                        />
                    </div>

                    <div className="register-field">
                        <label className="register-label" htmlFor="password">
                            ¿Cuál es tu contraseña?
                        </label>
                        <PasswordInput
                            className="register-input"
                            id="password"
                            name="password"
                            value={formState.password}
                            onChange={onChangeInput}
                            autoComplete="new-password"
                            minLength={8}
                            required
                            disabled={loading}
                            aria-describedby="password-hint"
                        />
                        <p className="register-hint" id="password-hint">
                            Usá al menos 8 caracteres.
                        </p>
                    </div>

                    {
                        response && !loading && (
                            <p
                                className="register-alert register-alert--success"
                                role="status"
                                aria-live="polite"
                            >
                                ¡Genial! Tu cuenta se creó correctamente. Redirigiendo al inicio de sesión…
                            </p>
                        )
                    }
                    {
                        error && !loading && (
                            <p
                                className="register-alert register-alert--error"
                                role="alert"
                            >
                                Error: {error}
                            </p>
                        )
                    }

                    <button
                        className="register-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Cargando…' : 'Continuar'}
                    </button>
                </form>

                <p className="register-footer">
                    ¿Ya tienes una cuenta?{' '}
                    <Link className="register-link" to="/login">
                        Inicia sesión
                    </Link>
                </p>
            </main>
        </div>
    )
}
