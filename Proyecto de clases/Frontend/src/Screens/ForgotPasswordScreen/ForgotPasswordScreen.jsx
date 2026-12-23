import React from 'react'
import { Link } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import { forgotPassword } from '../../services/authService'
import './ForgotPasswordScreen.css'

export default function ForgotPasswordScreen() {
    const { formState, onChangeInput } = useForm({
        email: ''
    })

    const { loading, response, error, sendRequest } = useRequest()

    function handleSubmit(event) {
        event.preventDefault()

        sendRequest(
            () => {
                return forgotPassword(formState.email)
            }
        )
    }

    return (
        <div className="forgot-screen">
            <main className="forgot-card">
                <div className="forgot-brand">
                    <svg
                        className="forgot-logo"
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
                    <span className="forgot-wordmark">Slack</span>
                </div>

                <h1 className="forgot-title">¿Has olvidado tu contraseña?</h1>
                <p className="forgot-subtitle">
                    Ingresá tu correo electrónico y te enviaremos las instrucciones para restablecerla.
                </p>

                <form
                    className="forgot-form"
                    onSubmit={handleSubmit}
                    aria-busy={loading}
                >
                    <div className="forgot-field">
                        <label className="forgot-label" htmlFor="email">
                            ¿Cuál es tu correo electrónico?
                        </label>
                        <input
                            className="forgot-input"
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

                    {
                        response && !loading && (
                            <p
                                className="forgot-alert forgot-alert--success"
                                role="status"
                                aria-live="polite"
                            >
                                {response.message}
                            </p>
                        )
                    }
                    {
                        error && !loading && (
                            <p
                                className="forgot-alert forgot-alert--error"
                                role="alert"
                            >
                                Error: {error}
                            </p>
                        )
                    }

                    <button
                        className="forgot-button"
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? 'Enviando…' : 'Enviar instrucciones'}
                    </button>
                </form>

                <div className="forgot-meta">
                    <p className="forgot-footer">
                        ¿Recordaste tu contraseña?{' '}
                        <Link className="forgot-link" to="/login">
                            Iniciá sesión
                        </Link>
                    </p>

                    <p className="forgot-footer">
                        ¿Aún no tenés cuenta?{' '}
                        <Link className="forgot-link" to="/register">
                            Creá una cuenta
                        </Link>
                    </p>
                </div>
            </main>
        </div>
    )
}
