/*
    Template del correo de verificacion de cuenta.

    Reproduce la estetica de las pantallas de Slack del Frontend:
    fondo blanco, logo + wordmark, titulo oscuro, texto gris muted y
    boton principal #611F69 con bordes redondeados.

    Se usa una maqueta con tablas y estilos inline para que se vea bien
    en la mayor cantidad de clientes de correo (Gmail, Outlook, Apple Mail).
*/

const escaparHtml = (valor = '') => {
    return String(valor)
        .replaceAll('&', '&amp;')
        .replaceAll('<', '&lt;')
        .replaceAll('>', '&gt;')
        .replaceAll('"', '&quot;')
        .replaceAll("'", '&#39;')
}

export function construirCorreoDeVerificacion({ nombre, email, enlace }) {
    const nombreSeguro = escaparHtml(nombre || '')
    const emailSeguro = escaparHtml(email || '')
    const enlaceSeguro = escaparHtml(enlace || '')
    const saludo = nombreSeguro ? `¡Hola, ${nombreSeguro}!` : '¡Hola!'

    const subject = 'Verificá tu correo electrónico para activar tu cuenta en Slack'

    const html = `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="color-scheme" content="light">
    <meta name="supported-color-schemes" content="light">
    <title>Verificá tu correo electrónico</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;500;700&display=swap');

        @media only screen and (max-width: 480px) {
            .email-title {
                font-size: 28px !important;
                line-height: 1.2 !important;
            }

            .email-subtitle {
                font-size: 16px !important;
            }

            .email-button {
                font-size: 16px !important;
            }
        }
    </style>
</head>
<body style="margin: 0; padding: 0; background-color: #FFFFFF;">
    <!-- Texto de vista previa que se muestra en la bandeja de entrada -->
    <div style="display: none; font-size: 1px; line-height: 1px; max-height: 0; max-width: 0; opacity: 0; overflow: hidden; mso-hide: all; color: #FFFFFF;">
        Confirmá tu dirección de correo electrónico para activar tu cuenta de Slack.
        &nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;&nbsp;&zwnj;
    </div>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #FFFFFF;">
        <tr>
            <td align="center" style="padding: 40px 16px;">
                <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 600px;">
                    <!-- Marca: icono oficial de Slack + wordmark -->
                    <tr>
                        <td align="center" style="padding-bottom: 32px;">
                            <table role="presentation" cellpadding="0" cellspacing="0" border="0" align="center">
                                <tr>
                                    <td valign="middle" style="padding-right: 10px;">
                                        <img
                                            src="cid:slack-logo"
                                            width="32"
                                            height="32"
                                            alt="Slack"
                                            style="display: block; width: 32px; height: 32px; border: 0; outline: none; text-decoration: none;"
                                        >
                                    </td>
                                    <td valign="middle" style="font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 24px; font-weight: 700; letter-spacing: -0.02em; line-height: 32px; color: #4A154B;">
                                        Slack
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Titulo principal -->
                    <tr>
                        <td align="center">
                            <h1 class="email-title" style="margin: 0; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 36px; font-weight: 700; line-height: 1.15; letter-spacing: -0.5px; color: #181818;">
                                Verificá tu correo electrónico
                            </h1>
                        </td>
                    </tr>

                    <!-- Texto introductorio -->
                    <tr>
                        <td align="center" style="padding-top: 12px;">
                            <p class="email-subtitle" style="margin: 0 auto; max-width: 460px; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 17px; line-height: 1.5; color: #616061;">
                                ${saludo} Gracias por crear tu cuenta en Slack.<br>
                                Solo falta un paso: confirmá que este correo es tuyo.
                            </p>
                        </td>
                    </tr>

                    <!-- Boton principal -->
                    <tr>
                        <td align="center" style="padding-top: 28px;">
                            <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width: 100%; max-width: 368px;">
                                <tr>
                                    <td align="center" bgcolor="#611F69" style="border-radius: 12px;">
                                        <a
                                            class="email-button"
                                            href="${enlaceSeguro}"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style="display: block; padding: 14px 24px; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 18px; font-weight: 700; line-height: 20px; color: #FFFFFF; text-decoration: none; border-radius: 12px;"
                                        >
                                            Verificar mi correo electrónico
                                        </a>
                                    </td>
                                </tr>
                            </table>
                        </td>
                    </tr>

                    <!-- Enlace de respaldo -->
                    <tr>
                        <td align="center" style="padding-top: 28px;">
                            <p style="margin: 0; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 14px; line-height: 1.5; color: #616061;">
                                ¿El botón no funciona? Copiá y pegá este enlace en tu navegador:
                            </p>
                            <p style="margin: 6px 0 0; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1.5; word-break: break-all;">
                                <a href="${enlaceSeguro}" target="_blank" rel="noopener noreferrer" style="color: #1264A3; font-weight: 500; text-decoration: underline;">
                                    ${enlaceSeguro}
                                </a>
                            </p>
                        </td>
                    </tr>

                    <!-- Separador -->
                    <tr>
                        <td style="padding-top: 32px;">
                            <div style="border-top: 1px solid #DDDDDD; line-height: 1px; font-size: 1px;">&nbsp;</div>
                        </td>
                    </tr>

                    <!-- Pie de correo -->
                    <tr>
                        <td align="center" style="padding-top: 24px;">
                            <p style="margin: 0; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1.5; color: #616061;">
                                Este correo se envió a <span style="font-weight: 700; color: #181818;">${emailSeguro}</span> porque alguien creó una cuenta de Slack con esta dirección.
                            </p>
                            <p style="margin: 8px 0 0; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 13px; line-height: 1.5; color: #616061;">
                                Si no fuiste vos, ignorá este mensaje. Por tu seguridad, no compartas este enlace con nadie.
                            </p>
                            <p style="margin: 20px 0 0; font-family: 'Noto Sans', -apple-system, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; font-size: 13px; font-weight: 700; line-height: 1.5; color: #4A154B;">
                                Equipo de Slack
                            </p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
    `.trim()

    const text = [
        saludo,
        '',
        'Gracias por crear tu cuenta en Slack. Solo falta un paso: confirmá que este correo es tuyo.',
        '',
        'Verificá tu correo electrónico ingresando a este enlace:',
        enlace,
        '',
        'Si el botón o el enlace no funcionan, copialo y pegalo en tu navegador.',
        '',
        `Este correo se envió a ${email} porque alguien creó una cuenta de Slack con esta dirección.`,
        'Si no fuiste vos, ignorá este mensaje. Por tu seguridad, no compartas este enlace con nadie.',
        '',
        'Equipo de Slack'
    ].join('\n')

    return { subject, html, text }
}
