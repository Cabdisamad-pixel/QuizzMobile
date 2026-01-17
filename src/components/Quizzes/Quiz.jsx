import { useDispatch, useSelector } from 'react-redux'
import quizStyle from './Quiz.module.css'
// import { Navigate } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import { quizSliceActions } from '../../store/Questions/questionSlice'
import User from '../user/User'

const Quiz = () => {

    const dispatch = useDispatch()

    const currentUser = useSelector(state => state.auth.currentUser)

    const subjects = useSelector(state => state.subjects)

    const navigate=  useNavigate()

    const subjectClickHandler = (subObj) => {
        dispatch(quizSliceActions.currentQuiz(subObj))
        navigate('/questions')
    }

    return (
        <>
            <div className={quizStyle.container}>

                <div className={quizStyle.innerContainer}>
                    <div className={quizStyle.greatingAndProfileUserContainer}>
                        <h1>👋🏻 Hi {currentUser.name} <br /> <h4>Great to see you again</h4></h1>
                        <div className={quizStyle.profile}>
                        </div>
                    </div>

                    <div className={quizStyle.header}>
                        <div className={quizStyle.points}>
                            <span className={quizStyle.icon}>⭐</span>
                            <div>
                                <h3>2300</h3>
                                <p>Total Points</p>
                            </div>
                        </div>
                        <div className={quizStyle.ranking}>
                            <span className={quizStyle.icon}>🏆</span>
                            <div>
                                <h3>32</h3>
                                <p>Ranking</p>
                            </div>
                        </div>
                    </div>

                    {/* Practice Section */}
                    <p className={quizStyle.sectionTitle}>Practice More</p>

                    <div className={quizStyle.quizCard}>
                        <div className={quizStyle.quizProgress}></div>
                        <div className={quizStyle.quizContent}>
                            <h4>Daily Quiz</h4>
                            <p>20 mixed questions</p>
                        </div>
                        <p className={quizStyle.participants}>120 participated</p>
                    </div>

                    {/* Study Section */}
                    <p className={quizStyle.sectionTitle}>Continue Studying</p>

                    <div className={quizStyle.subjects}>
                        {subjects.map((sub) => {
                            return (
                                <div className={quizStyle.subjectCard} onClick={() => subjectClickHandler(sub)}>
                                    <div className={quizStyle.subjectIconB}>{sub.letter}</div>
                                    <div>
                                        <h4>{sub.name}</h4>
                                        <p>{sub.questions} questions left</p>
                                    </div>
                                </div>
                            )
                        })}

                        {/* <div className={quizStyle.subjectCard}>
                            <div className={quizStyle.subjectIconB}>B</div>
                            <div>
                                <h4>History</h4>
                                <p>6 questions left</p>
                            </div>
                        </div>

                        <div className={quizStyle.subjectCard}>
                            <div className={quizStyle.subjectIconC}>C</div>
                            <div>
                                <h4>Biology</h4>
                                <p>20 questions left</p>
                            </div>
                        </div> */}
                    </div>
                </div>
                <User/>


            </div>
        </>
    )


}

export default Quiz