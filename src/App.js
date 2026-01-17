import logo from './logo.svg';
import './App.css';
import Auth from './components/Auth/Auth';
import { useDispatch, useSelector } from 'react-redux';
import Quiz from './components/Quizzes/Quiz';
import { useEffect } from 'react';
import { Router, Route, Routes } from 'react-router-dom';
// import { Routes } from 'react-router-dom';
import { BrowserRouter } from 'react-router-dom';
import Questions from './components/Quizzes/Questions/Questions';
import { authSliceActions, requestAuthData, sendingData } from './store/Auth/authSlice';
import { requestUserPoints, sendingUserInfo } from './store/UserPoints/UserPointsSlice';
import User from './components/user/User';
import UserProfile from './components/user/profile/UserProfile';
import EditProfile from './components/user/profile/EditProfile/EditProfile';
import LeaderBoard from './components/LeaderBoard/LeaderBoard';


function App() {


  const dispatch = useDispatch()

  

  const ArrayOfQuiz = useSelector(state => state.question)
  const questions = useSelector(state => state.question)

  console.log(questions.currentQuiz);




  const users = useSelector(state => state.auth.users)
  // const users = useSelector(state => state.auth.currentUser)

  console.log(users, 'waa kuwanaa alll  uers ka ');


  const isLoggedIn = useSelector(state => state.auth.isLoggedIn)

  const usersInfo = useSelector(state => state.userPoints.users)
  console.log(usersInfo, 'waa kuwanaa userPoints');



    // // sneding user Auth data into the fireBase

  useEffect(() => {

    dispatch(sendingData(users));
    console.log(users);
    

  }, [users])

  // // sending user points data into the fireBase

  useEffect(() => {
    dispatch(sendingUserInfo(usersInfo))
  },[usersInfo])


  // sending request from the firBase to get all users Auth 

  useEffect(() => {

    dispatch(requestAuthData())

  }, [])

  // // sendig the request from the fireBase to get all user points

  useEffect(() => {

    dispatch(requestUserPoints())

  }, [])







  return (
    <div className="App">

      {/* {!isLoggedIn && <Auth />} */}
      {/* {isLoggedIn && <Quiz />} */}

      

      <BrowserRouter>

        <Routes>
          <Route path='/' element={<Auth />} />
          <Route path="/quiz" element={<Quiz />} />
          <Route path="/LeaderBoard" element={<LeaderBoard/>} />
          <Route path='/questions' element={<Questions />} />
          <Route path='/UserSetting' element={<UserProfile/>} />
          <Route path='/editProfile' element={<EditProfile/>} />
        </Routes>

      </BrowserRouter>
      {/* {isLoggedIn && <User/>} */}
    </div>
  );

}

export default App;
