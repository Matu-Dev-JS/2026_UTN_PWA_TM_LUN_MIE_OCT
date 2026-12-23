import React, { useEffect } from 'react'
import { login } from '../../services/authService'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import useAuth from '../../hooks/useAuth'
import PasswordInput from '../../components/PasswordInput'
import { Link, useNavigate } from 'react-router'
import './LoginScreen.css'

export default function LoginScreen() {
    const navigate = useNavigate()
    const { iniciarSesion } = useAuth()

    const { formState, onChangeInput } = useForm({
        email: '',
        password: ''
    })

    const { loading, error, response, sendRequest } = useRequest()

    function handleSubmit(event) {
        event.preventDefault()
        sendRequest(
            () => {
                return login(formState.email, formState.password)
            }
        )
    }

    useEffect(
        () => {
            if (response && response.ok) {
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
        <div className="login-screen">
            <main className="login-card">
                <div className="login-brand">
                    <svg
                        className="login-logo"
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
                    <span className="login-wordmark">Slack</span>
                </div>

                <h1 className="login-title">Inicia sesión en Slack</h1>
                <p className="login-subtitle">
                    Te damos la bienvenida de nuevo. Ingresá tus datos para continuar.
                </p>

                <form
                    className="login-form"
                    onSubmit={handleSubmit}
                    aria-busy={loading}
                >
                    <div className="login-field">
                        <label className="login-label" htmlFor="email">
                            ¿Cuál es tu correo electrónico?
                        </label>
                        <input
                            className="login-input"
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

                    <div className="login-field">
                        <label className="login-label" htmlFor="password">
                            ¿Cuál es tu contraseña?
                        </label>
                        <PasswordInput
                            className="login-input"
                            id="password"
                            name="password"
                            value={formState.password}
                            onChange={onChangeInput}
                            autoComplete="current-password"
                            required
                            disabled={loading}
                        />
                    </div>

                    {
                        response && !loading && (
                            <p
                                className="login-alert login-alert--success"
                                role="status"
                                aria-live="polite"
                            >
                                ¡Listo! Iniciaste sesión correctamente.
                            </p>
                        )
                    }
                    {
                        error && !loading && (
                            <p
                                className="login-alert login-alert--error"
                                role="alert"
                            >
                                Error: {error}
                            </p>
                        )
                    }

                    <button
                        className="login-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Cargando…' : 'Iniciar sesión'}
                    </button>
                </form>

                <div className="login-meta">
                    <p className="login-meta-row">
                        <Link className="login-link" to="/forgot-password">
                            ¿Olvidaste tu contraseña?
                        </Link>
                    </p>
                    <p className="login-meta-row">
                        <span>¿Aún no tienes cuenta?</span>
                        <Link className="login-link" to="/register">
                            Crea una cuenta
                        </Link>
                    </p>
                    <p className="login-meta-row">
                        <span>¿Aún no has validado tu correo?</span>
                        <Link className="login-link" to="/resend-verification-email">
                            Validar
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    )
}
