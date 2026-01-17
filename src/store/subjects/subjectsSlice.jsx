import { createSlice } from "@reduxjs/toolkit";






const subjects = [
    {
        id : 1,
        name : 'math',
        questions :10,
        letter : 'A'
    },
    {
        id : 2,
        name : 'JavaScript',
        questions : 10,
        letter : 'B'
    },
    {
        id : 3,
        name : 'Html&Css',
        questions : 10,
        letter : 'C'
    }
]

const subjectsSlice  = createSlice({
    name: 'subjects',
    initialState : subjects,
    reducers:{
        addingSubject () {

        },
        removingSubject () {

        }
    } 
})


export default subjectsSlice