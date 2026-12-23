import { useState } from 'react'
import './PasswordInput.css'

export default function PasswordInput({ className = '', disabled = false, ...props }) {
    const [mostrarPassword, setMostrarPassword] = useState(false)

    const etiquetaBoton = mostrarPassword ? 'Ocultar contraseña' : 'Mostrar contraseña'

    return (
        <div className="password-input">
            <input
                {...props}
                className={`password-input__control ${className}`.trim()}
                type={mostrarPassword ? 'text' : 'password'}
                disabled={disabled}
            />

            <button
                className="password-input__toggle"
                type="button"
                onClick={() => setMostrarPassword((valor) => !valor)}
                disabled={disabled}
                aria-label={etiquetaBoton}
                title={etiquetaBoton}
            >
                <svg
                    className="password-input__icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                    focusable="false"
                >
                    {
                        mostrarPassword ? (
                            <>
                                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.89 1 12c.74-2.1 2.07-3.91 3.77-5.23" />
                                <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.11 11 8a11.8 11.8 0 0 1-2.16 3.19" />
                                <path d="M14.12 14.12a3 3 0 0 1-4.24-4.24" />
                                <path d="M1 1l22 22" />
                            </>
                        ) : (
                            <>
                                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                                <circle cx="12" cy="12" r="3" />
                            </>
                        )
                    }
                </svg>
            </button>
        </div>
    )
}
