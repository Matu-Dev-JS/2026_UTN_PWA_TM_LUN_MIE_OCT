import React, { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import useForm from '../../hooks/useForm'
import useRequest from '../../hooks/useRequest'
import PasswordInput from '../../components/PasswordInput'
import { resetPassword } from '../../services/authService'
import './ResetPasswordScreen.css'

export default function ResetPasswordScreen() {
    const { reset_token } = useParams()
    const navigate = useNavigate()

    const { formState, onChangeInput } = useForm({
        password: '',
        confirmPassword: ''
    })

    const { loading, response, error, sendRequest } = useRequest()
    const [errorValidacion, setErrorValidacion] = useState(null)
    const [segundosRestantes, setSegundosRestantes] = useState(3)

    const recuperacionExitosa = Boolean(response && response.ok)

    useEffect(
        () => {
            if (!recuperacionExitosa) {
                return
            }

            /* Redirige al login 3 segundos despues de actualizar la contraseña */
            const timer = setTimeout(
                () => {
                    navigate('/login')
                },
                3000
            )

            const interval = setInterval(
                () => {
                    setSegundosRestantes(
                        (segundos) => (segundos > 0 ? segundos - 1 : 0)
                    )
                },
                1000
            )

            return () => {
                clearTimeout(timer)
                clearInterval(interval)
            }
        },
        [recuperacionExitosa, navigate]
    )

    function handleInputChange(event) {
        setErrorValidacion(null)
        onChangeInput(event)
    }

    function handleSubmit(event) {
        event.preventDefault()

        if (!formState.password.trim()) {
            setErrorValidacion('El campo contraseña es requerido.')
            return
        }
        if (formState.password.length < 8) {
            setErrorValidacion('La contraseña debe tener al menos 8 caracteres.')
            return
        }
        if (formState.password !== formState.confirmPassword) {
            setErrorValidacion('Las contraseñas no coinciden.')
            return
        }

        setErrorValidacion(null)

        sendRequest(
            () => {
                return resetPassword(reset_token, formState.password)
            }
        )
    }

    return (
        <div className="reset-screen">
            <main className="reset-card">
                <div className="reset-brand">
                    <svg
                        className="reset-logo"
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
                    <span className="reset-wordmark">Slack</span>
                </div>

                {
                    recuperacionExitosa ? (
                        <>
                            <h1 className="reset-title">¡Contraseña actualizada!</h1>
                            <p
                                className="reset-alert reset-alert--success"
                                role="status"
                                aria-live="polite"
                            >
                                {response.message}
                            </p>
                            <p className="reset-redirect">
                                Redirigiendo al inicio de sesión en {segundosRestantes} {segundosRestantes === 1 ? 'segundo' : 'segundos'}…
                            </p>
                            <div className="reset-meta">
                                <p className="reset-footer">
                                    <Link className="reset-link" to="/login">
                                        Ir al inicio de sesión ahora
                                    </Link>
                                </p>
                            </div>
                        </>
                    ) : (
                        <>
                            <h1 className="reset-title">Restablecé tu contraseña</h1>
                            <p className="reset-subtitle">
                                Ingresá y confirmá tu nueva contraseña para recuperar el acceso a tu cuenta.
                            </p>

                            <form
                                className="reset-form"
                                onSubmit={handleSubmit}
                                aria-busy={loading}
                            >
                                <div className="reset-field">
                                    <label className="reset-label" htmlFor="password">
                                        Nueva contraseña
                                    </label>
                                    <PasswordInput
                                        className="reset-input"
                                        id="password"
                                        name="password"
                                        value={formState.password}
                                        onChange={handleInputChange}
                                        autoComplete="new-password"
                                        minLength={8}
                                        required
                                        disabled={loading}
                                        aria-describedby="password-hint"
                                    />
                                    <p className="reset-hint" id="password-hint">
                                        Debe tener al menos 8 caracteres.
                                    </p>
                                </div>

                                <div className="reset-field">
                                    <label className="reset-label" htmlFor="confirmPassword">
                                        Confirmá la nueva contraseña
                                    </label>
                                    <PasswordInput
                                        className="reset-input"
                                        id="confirmPassword"
                                        name="confirmPassword"
                                        value={formState.confirmPassword}
                                        onChange={handleInputChange}
                                        autoComplete="new-password"
                                        required
                                        disabled={loading}
                                    />
                                </div>

                                {
                                    (errorValidacion || error) && !loading && (
                                        <p
                                            className="reset-alert reset-alert--error"
                                            role="alert"
                                        >
                                            Error: {errorValidacion || error}
                                        </p>
                                    )
                                }

                                <button
                                    className="reset-button"
                                    type="submit"
                                    disabled={loading}
                                >
                                    {loading ? 'Actualizando…' : 'Cambiar contraseña'}
                                </button>
                            </form>

                            {
                                error && !loading && (
                                    <div className="reset-meta">
                                        <p className="reset-footer">
                                            ¿El enlace venció o ya fue usado?{' '}
                                            <Link className="reset-link" to="/forgot-password">
                                                Solicitar un nuevo enlace
                                            </Link>
                                        </p>
                                        <p className="reset-footer">
                                            <Link className="reset-link" to="/login">
                                                Volver al inicio de sesión
                                            </Link>
                                        </p>
                                    </div>
                                )
                            }
                        </>
                    )
                }
            </main>
        </div>
    )
}
