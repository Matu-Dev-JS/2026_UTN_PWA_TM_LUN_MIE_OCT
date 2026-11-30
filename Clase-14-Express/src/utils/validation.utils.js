export function validarEmail(email) {
    const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return regex.test(email.trim());
}

export function validarStringRequerido(string){
    const condicion = string && typeof string === "string" && string.trim() !== ""
    return condicion
}