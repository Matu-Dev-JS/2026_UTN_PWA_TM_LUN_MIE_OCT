/* 
    El access_token es un JWT con formato header.payload.firma
    El payload es un JSON pasado a base64 con los datos de sesion que firmo el backend
    ({ id, email, nombre, fecha_creacion })
    Decodificarlo nos permite recuperar el usuario sin volver a pedirlo al servidor
*/
export function decodificarToken (access_token){
    try {
        const payload_base64 = access_token.split('.')[1]
        if(!payload_base64){
            return null
        }

        //El payload viene en base64url, lo pasamos a base64 "normal"
        const payload_normal = payload_base64.replace(/-/g, '+').replace(/_/g, '/')

        //atob devuelve un string "binario", lo rearmamos como UTF-8 para no romper acentos ni ñ
        const payload_utf8 = decodeURIComponent(
            atob(payload_normal)
                .split('')
                .map(caracter => '%' + ('00' + caracter.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        )

        const datos = JSON.parse(payload_utf8)

        //Si el token tiene fecha de expiracion y ya vencio, no hay sesion valida
        if(datos.exp && datos.exp * 1000 < Date.now()){
            return null
        }

        return datos
    }
    catch (error){
        //Token roto, modificado o con formato invalido
        return null
    }
}
