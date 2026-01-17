
import { useDispatch, useSelector } from 'react-redux'
import useInput from '../../Hooks/input'
import authStyles from './Auth.module.css'
import { authSliceActions } from '../../store/Auth/authSlice'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { userPointsSliceActions } from '../../store/UserPoints/UserPointsSlice'
import Select from "react-select";
import countryList from "react-select-country-list";
import { BsTelephone } from "react-icons/bs";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";



const Auth = () => {


    const [incorrect, setIncorrect] = useState(false);

    const options = countryList().getData();

    const navigate = useNavigate()

    // list of userPoints in the store from the redux
    const listOfUserPoints = useSelector(state => state.userPoints.users)

    // console.log();


    // list of userPoints in the store from the redux
    const listOfQuiz = useSelector(state => state.question.Quizes);

    const [isExiestUser, setIsExiestUser] = useState(true)

    const users = useSelector(state => state.auth.users)

    const dispatch = useDispatch();

    // using Custom Hook for All Inputs

    // first Name custom Hook
    const { input: name, isValid: nameIsValid, invalid: inValidName, inputHandler: nameHandler, blurHandler: nameBlur, resetHandler: resetName, } = useInput((input) => input.trim().length >= 5);

    // last name Custom Hook
    const { input: lastName, isValid: lastNameIsValid, invalid: inValidLastName, inputHandler: lastNameHandler, blurHandler: lastNameBlur, resetHandler: resetLastName, } = useInput((input) => input.trim().length >= 5);

    // email Custom Hook
    const { input: email, isValid: emialIsValid, invalid: InValidEmail, inputHandler: emailHandler, blurHandler: emailBlur, resetHandler: resetEmail, } = useInput((input) => input.includes('@'));

    // password Custom
    const { input: password, isValid: passwordIsValid, invalid: inValidPassword, inputHandler: passwordHandler, blurHandler: passwordBlur, resetHandler: resetPassword, } = useInput((input) => input.trim().length >= 5);


    const [country,setCountry] = useState('')

    const [phone, setPhone] = useState('');


    const onChangeCountry = (e) => {
        // console.log(e.label);
        setCountry(e.label)
    }
    const onChangePhone = (e) => {
        setPhone(e)
        // console.log(e);
        
    }

    const existUserChangeHandler = () => {
        setIsExiestUser(prev => !prev)
        resetEmail();
        resetPassword();
        resetName();
        resetLastName();
    }

    
    const submitIsValid = isExiestUser ? emialIsValid && passwordIsValid : nameIsValid && lastNameIsValid && country && phone && emialIsValid && passwordIsValid


    const onSubmitHandler = (e) => {
        e.preventDefault()




        if (isExiestUser) {

            const foundedUser = users.find((user) => {

                if (user.email === email && user.password === password) {
                    dispatch(authSliceActions.currentUserHandler(user))
                    return user.email === email && user.password === password
                }
            })

            console.log(foundedUser && 'waa sax waa qof horay u jiray ');

            if (foundedUser) {

                dispatch(authSliceActions.isLoggedIn())
            } else {
                // alert('in correct email or password');
                setIncorrect(true);
                return
            }

        }
        else {
            const foundedUser = users.find((user) => {
                return user.email === email
            })
            if (foundedUser) {
                // alert('horay ayuu u jiray email kaan ', email)
                setIncorrect(true)
                return
            }
            else {

                const newUser = {
                    id: users.length + 1,
                    name: name,
                    phone ,
                    country ,
                    email: email,
                    password: password
                }
                const foundedAvailbleQuizes = listOfQuiz.map((quiz) => {
                    return { id: quiz.id, name: quiz.subjectName, answered: 0, questions: quiz.questions.length, currentQuestion: 0, progressBar: 0, isFinished: false }
                })

                console.log(foundedAvailbleQuizes, 'waa kanaa quizes ka ');

                const newUserPoint = {
                    id: users.length + 1,
                    name: name,
                    quizes: foundedAvailbleQuizes
                }
                dispatch(userPointsSliceActions.addingNewUSerPoints(newUserPoint))
                dispatch(authSliceActions.addingNewUser(newUser))
                // dispatch(authSliceActions.currentUserHandler(newUser))

                alert(newUser.name + newUser.email + newUser.id);

            }

        }


        navigate('/Quiz')
    }


    const descriptionLoginUser = !isExiestUser ? 'Alreday a Member ?' : 'Not a Member yet'

    return (
        <div className={authStyles.container} style={{ position: 'relative', overflow: 'hidden' }}>
            {/* <div className={authStyles.headerActions}>

            </div> */}
            <div className={authStyles.orangeCircle}></div>
            <div className={!isExiestUser ? authStyles.SignUp : authStyles.Login}>


                <form onSubmit={onSubmitHandler}>
                    {incorrect && <div className={authStyles.incorrect}>incorrect</div>}
                    {!isExiestUser && <div> <div className={authStyles.names}>
                        <div className={authStyles.inlineInput}>
                            <i class="fa-solid fa-user"></i>
                            <input type="text" onChange={nameHandler} onBlur={nameBlur} className=
                                {inValidName && authStyles.invalid} placeholder='Enter The First Name' value={name} />
                        </div>
                        <div className={authStyles.inlineInput}>
                            <i class="fa-solid fa-user"></i>
                            <input type="text" onChange={lastNameHandler} onBlur={lastNameBlur} className={inValidLastName && authStyles.invalid} value={lastName} placeholder='Enter The Last Name' />
                        </div>

                    </div>
                        <div className={authStyles.CountryAndPhone}>
                            <div className={authStyles.Select}><Select styles={{ backroundColor: 'transparent' }} options={options}  onChange={onChangeCountry} placeholder={'select country'} /></div>
                            <div className={authStyles.inputPhone} >
                                <BsTelephone color='white' />
                                <PhoneInput
                                    onChange={onChangePhone}
                                    inputStyle={{ width: "100%" }}
                                    enableSearch={true}
                                    containerClass="no-flag-bg"
                                    value={country}
                                    placeholder='252 61 XXXXXXX'
                                />
                            </div>
                        </div>
                    </div>
                    }
                    <div className={authStyles.inputsAndProceedButton}>
                        <div className={authStyles.AloneInput}>
                            <i class="fa-solid fa-envelope"></i>
                            <input type="email" placeholder='enter email' value={email} onChange={emailHandler} onBlur={emailBlur} />
                        </div>

                        <div className={authStyles.AloneInput}>
                            <i class="fa-solid fa-lock"></i>
                            <input type="password" placeholder='enter password' value={password} onChange={passwordHandler} onBlur={passwordBlur} />
                        </div>

                        <button disabled={!submitIsValid} className={authStyles.AloneButton}>
                            <p>{!isExiestUser ? 'Sign Up' : 'Sign In'}</p>
                            <i class="fa-solid fa-arrow-right"></i>
                        </button>
                        <div className={authStyles.loginNow} style={{ cursor: 'pointer', fontSize: '1.1rem' }}>
                            {descriptionLoginUser} <span style={{ color: 'blue', fontWeight: 'bold', textDecoration: 'underLine' }} onClick={existUserChangeHandler}>{isExiestUser ? 'join Now' : 'Login Now'}</span>
                        </div>
                    </div>

                </form>
            </div>
        </div>
    )
}

export default Auth