import { configureStore, createSlice, createStore } from "@reduxjs/toolkit"
import subjectsSlice from "../subjects/subjectsSlice";

// sending authData/usersData to the fireBase as a backEnd


export const sendingData = (users) => {
    return async (dispatch) => {
        // console.log(users);

        try {

            const response = await fetch('https://quizapp-2a084-default-rtdb.firebaseio.com/users.json', {

                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(users)
            }
            )

            if (!response.ok) {
                throw new Error('somthing wrong ');
            }

            const data = await response.json();

            // return data

            // dispatch(authSliceActions.holdingAllUsers(data.users))

        }
        catch (error) {
            console.log(error);
        }
    }
}

// requesting data from the fireBase 

export const requestAuthData = () => {

    return async (dispatch) => {
        // console.log(users);

        try {

            const response = await fetch('https://quizapp-2a084-default-rtdb.firebaseio.com/users.json')

            if (!response.ok) {
                throw new Error('somthing wrong ');
            }

            const data = await response.json();

            // return data

            dispatch(authSliceActions.holdingAllUsers(data))

        }
        catch (error) {
            console.log(error);
        }
    }
}


const initialAuthState = {
    users: [
        {
            id: 1,
            email: 'cabdisamad@gmail.com',
            name: 'Pixel',
            phone: 252619842031,
            country: 'somalia',
            password: 'cabdisamad123'
        }
    ],
    isLoggedIn: false,
    currentUser: {}
}


const authSlice = createSlice({
    name: 'auth',
    initialState: initialAuthState,
    reducers: {
        holdingAllUsers(state, action) {
            console.log(action.payload);

            state.users = action.payload
        },
        addingNewUser(state, action) {
            state.users.push(action.payload)
            // console.log();
            state.isLoggedIn = true;
            state.currentUser = action.payload
            console.log(action.payload, 'waa kan waa lagui daray');
            console.log(state.users);

            console.log(state.currentUser);

        },
        updatingUserInfo(state, action) {
            const { id, updatedInfo } = action.payload
            const foundedUser = state.users.find((user) => {
                return user.id === action.payload.id
            })
            if (foundedUser) {
                Object.assign(foundedUser, updatedInfo);
                Object.assign(state.currentUser, updatedInfo)
            }
            console.log();
            
        },
        // removingOldUser(state, action) {
        //     const existingUser = state.users.findIndex((curentUser) => {
        //         return curentUser.id === action.payload.id
        //     })

        //     const filteredList = state.users.filter((user) => {
        //         return user.id !== existingUser.id
        //     })

        //     state.users = filteredList
        // },
        isLoggedIn(state, action) {
            state.isLoggedIn = !state.isLoggedIn
        },
        currentUserHandler(state, action) {
            state.currentUser = action.payload
        }
    }
})

export const authSliceActions = authSlice.actions


export default authSlice