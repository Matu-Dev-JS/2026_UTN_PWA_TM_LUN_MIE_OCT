/* 
Logica de extraccion y sincronizacion de nuestro formulario con el estado formState
*/

import { useState } from "react"

export default function useForm (initial_state){
    const [formState, setFormState] = useState(initial_state)

    function onChangeInput (event){
        const field_name = event.target.name
        const field_value = event.target.value
        setFormState(
            {
                ...formState, 
                [field_name]: field_value
            }
        )
    }

    return {formState, onChangeInput}
}