import React, { useEffect, useRef } from 'react'
import { Link, useParams } from 'react-router'
import useRequest from '../../hooks/useRequest'
import { verifyEmail } from '../../services/authService'
import './EmailVerifiedScreen.css'

export default function EmailVerifiedScreen() {
    const { verification_token } = useParams()
    const { loading, response, error, sendRequest } = useRequest()
    const solicitudEnviada = useRef(false)

    useEffect(
        () => {
            /* Evita disparar la verificacion mas de una vez (por ejemplo, con StrictMode) */
            if (solicitudEnviada.current) {
                return
            }
            solicitudEnviada.current = true

            sendRequest(
                () => {
                    return verifyEmail(verification_token)
                }
            )
        },
        [verification_token, sendRequest]
    )

    return (
        <div className="email-verified-screen">
            <main className="email-verified-card">
                <div className="email-verified-brand">
                    <svg
                        className="email-verified-logo"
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
                    <span className="email-verified-wordmark">Slack</span>
                </div>

                {
                    loading && (
                        <>
                            <h1 className="email-verified-title">Estamos validando tu cuenta</h1>
                            <p className="email-verified-subtitle" role="status" aria-live="polite">
                                Aguarda unos instantes mientras confirmamos tu correo electrónico…
                            </p>
                        </>
                    )
                }

                {
                    !loading && response && (
                        <>
                            <h1 className="email-verified-title">¡Cuenta verificada!</h1>
                            <p
                                className="email-verified-alert email-verified-alert--success"
                                role="status"
                                aria-live="polite"
                            >
                                {response.message}
                            </p>
                            <p className="email-verified-footer">
                                Ya podés iniciar sesión.{' '}
                                <Link className="email-verified-link" to="/login">
                                    Ir al inicio de sesión
                                </Link>
                            </p>
                        </>
                    )
                }

                {
                    !loading && error && (
                        <>
                            <h1 className="email-verified-title">No pudimos verificar tu cuenta</h1>
                            <p
                                className="email-verified-alert email-verified-alert--error"
                                role="alert"
                            >
                                {error}
                            </p>
                            <div className="email-verified-meta">
                                <p className="email-verified-footer">
                                    ¿El enlace venció o ya fue usado?{' '}
                                    <Link className="email-verified-link" to="/resend-verification-email">
                                        Reenviar correo de verificación
                                    </Link>
                                </p>
                                <p className="email-verified-footer">
                                    <Link className="email-verified-link" to="/login">
                                        Volver al inicio de sesión
                                    </Link>
                                </p>
                            </div>
                        </>
                    )
                }
            </main>
        </div>
    )
}
