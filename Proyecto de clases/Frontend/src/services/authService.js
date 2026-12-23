const URL_BACKEND = 'http://localhost:8080'

export async function register (name, email, password){
    const response = await fetch(
        URL_BACKEND + '/api/auth/register',
        {
            method: 'POST',
            body: JSON.stringify({
                name: name, 
                email: email, 
                password: password
            }),
            headers: {
                //Informamos al servidor que vamos a enviar un JSON
                'Content-Type': 'application/json'
            }
        }
    )
    //La respuesta del servidor la leemos como un JSON
    const data = await response.json()
    console.log(data)
    return data
}


export async function login (email, password){
    const response = await fetch(
        URL_BACKEND + '/api/auth/login',
        {
            method: 'POST',
            body: JSON.stringify({
                email: email, 
                password: password
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
    const data = await response.json()
    return data
}

export async function verifyEmail (verificationToken){
    const response = await fetch(
        URL_BACKEND + '/api/auth/verify-email/' + encodeURIComponent(verificationToken),
        {
            method: 'GET'
        }
    )
    const data = await response.json()
    return data
}

export async function resendVerificationEmail (email){
    const response = await fetch(
        URL_BACKEND + '/api/auth/resend-verification-email',
        {
            method: 'POST',
            body: JSON.stringify({
                email: email
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
    const data = await response.json()
    return data
}

export async function forgotPassword (email){
    const response = await fetch(
        URL_BACKEND + '/api/auth/forgot-password',
        {
            method: 'POST',
            body: JSON.stringify({
                email: email
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
    const data = await response.json()
    return data
}

export async function resetPassword (resetToken, password){
    const response = await fetch(
        URL_BACKEND + '/api/auth/reset-password/' + encodeURIComponent(resetToken),
        {
            method: 'POST',
            body: JSON.stringify({
                password: password
            }),
            headers: {
                'Content-Type': 'application/json'
            }
        }
    )
    const data = await response.json()
    return data
}