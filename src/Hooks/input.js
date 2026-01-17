import { useState } from "react"
// import 

const useInput = (invalidM) => {

    const [input, setInput] = useState('');
    const [touch, setTouch] = useState('');

    const inputHandler = (e) => {
        setInput(e.target.value)
    }
    const blurHandler = () => {
        setTouch(true)
    }


    const invalid = input.trim() === '' && touch
    const isValid = invalidM(input)

    const resetHandler = () => {
        setInput('');
        setTouch(false)
    }

    return{
        input,
        touch,
        isValid,
        invalid,
        inputHandler,
        blurHandler,
        resetHandler
    }
}
export default useInput