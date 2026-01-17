import { createSlice } from "@reduxjs/toolkit";
// import { act } from "react";



// const fetchingUsersInfo = () => {
//     return (dispatch) => {

//     }
// }

export const sendingUserInfo = (usersInfo) => {
    return async (dispatch) => {
        try {

            const response = await fetch('https://userpoints-aa244-default-rtdb.firebaseio.com/points.json', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(usersInfo)
            })

            if (!response.ok) {
                throw new Error('somthing wrong with the connection');
            }



        }
        catch (error) {

            console.log(error);


        }

    }
}

// request user points form the firBase

export const requestUserPoints = () => {
    return async (dispatch) => {
        try {

            const response = await fetch('https://userpoints-aa244-default-rtdb.firebaseio.com/points.json')

            if (!response.ok) {
                throw new Error('somthing wrong with the connection');
            }

            const data = await response.json()

            dispatch(userPointsSliceActions.holdingAlluser(data))
        }
        catch (error) {
            console.log(error);
        }

    }
}



const initialState = {
    users: [
        {
            id: 1,
            quizes: [
                {
                    id: 1,
                    name: 'math',
                    answered: 0,
                    questions: 10,
                    currentQuestion: 0,
                    progressBar : 0,
                    isFinished: false
                },
                {
                    id: 2,
                    name: 'javaScript',
                    answered: 0,
                    questions: 10,
                    currentQuestion: 0,
                    progressBar : 0,
                    isFinished: false
                },
                {
                    id: 3,
                    name: 'Html&Css',
                    answered: 0,
                    questions: 10,
                    currentQuestion: 0,
                    progressBar : 0,
                    isFinished: false
                },

            ]
        }
    ]
}

const UserPointsSlice = createSlice({
    name: 'UserPoints',
    initialState: initialState,
    reducers: {
        holdingAlluser(state, action) {
            state.users = action.payload
        },
        addingNewUSerPoints(state, action) {
            state.users.push(action.payload)
        },
        next(state, action) {
            const foundedUser = state.users.find(user => {
                return user.id === action.payload.userId
            })
            const foundedQuiz = foundedUser.quizes.find((quiz) => {
                return quiz.id === action.payload.quizId
            })

            foundedQuiz.progressBar += 100 / foundedQuiz.questions

            if (action.payload.answered === true) {
                foundedQuiz.answered += 1
            }

            if (foundedQuiz.currentQuestion === foundedQuiz.questions - 1 ) {
                foundedQuiz.isFinished = true
            }
            else {
                foundedQuiz.currentQuestion += 1
            }
        },
        skip(state, action){
            const foundedUser = state.users.find((user) => {
                return user.id === action.payload.userId;

            })
            console.log(foundedUser);

            const foundedQuiz = foundedUser.quizes.find((quiz) => {
                return quiz.id === action.payload.quizId
            })

            // foundedUser.quizes[action.payload.quizId].currentQuestion+=1
            // foundedQuiz.currentQuestion += 1
            if (foundedQuiz.currentQuestion === foundedQuiz.questions - 1 ) {
                foundedQuiz.isFinished = true
            }
            else {
                foundedQuiz.currentQuestion += 1
                foundedQuiz.progressBar += 10
            }
            
        }
    }
})


export const userPointsSliceActions = UserPointsSlice.actions


export default UserPointsSlice