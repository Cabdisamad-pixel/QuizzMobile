import { configureStore } from "@reduxjs/toolkit"; 
import authSlice from "./Auth/authSlice";
import subjectsSlice from "./subjects/subjectsSlice";
import questionSlice from "./Questions/questionSlice";
import UserPointsSlice from "./UserPoints/UserPointsSlice";

const store = configureStore({
    reducer :{ 
        auth : authSlice.reducer,
        subjects : subjectsSlice.reducer,
        question : questionSlice.reducer,
        userPoints : UserPointsSlice.reducer
    }   
});



export default store