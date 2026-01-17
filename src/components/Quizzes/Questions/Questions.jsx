import React, { useState } from "react";
import questionsStyles from "./questions.module.css";
import { useDispatch, useSelector } from "react-redux";
import { userPointsSliceActions } from "../../../store/UserPoints/UserPointsSlice";
import Finished from "../Finished/Finished";

const Questions = () => {


    const dispatch = useDispatch()

    // const  [touchedAnswer, setTouchedAnswer] = useState(false)
    const [touchedButton, setTouchedButton] = useState(null)

    // This is the current user Now
    const currentUser = useSelector(state => state.auth.currentUser)

    console.log(currentUser);


    // This is the current Quiz Now
    const questions = useSelector(state => state.question.currentQuiz)

    console.log(questions);
    

    // console.log(questions.isFinished);



    // user ka in la helo ka dibneh la sii helo quiz kaas ka dib la heli karo currentQuestion index

    const usersPoints = useSelector(state => state.userPoints)

    const foundedUser = usersPoints.users.find((user) => {

        console.log(user.id);
        console.log(currentUser.id);


        return user.id === currentUser.id
    })// waa user ka hada isticmaalaayo oo laga soo dhex helay array-da dhexdeeda

    console.log(foundedUser);


    // console.log(foundedUser.quizes[0].isFinished);


    const foundedCurrentQuestion = foundedUser.quizes.find((quiz) => {
        return quiz.id === questions.id
    })

    const findQuizIndex = foundedUser.quizes.findIndex((quiz) => {
        return quiz.id === foundedCurrentQuestion.id
    })

    console.log(foundedUser.quizes[findQuizIndex].answered);// waa test hadii ay sax tahay 
    

    console.log(findQuizIndex,'waa quiz index ka');
    

    console.log(foundedCurrentQuestion.currentQuestion, 'waa kan ');



    console.log(foundedCurrentQuestion);


    const answerHandler = (option) => {

        setTouchedButton(option.id)

    }

    const ClassName = questions.questions[foundedCurrentQuestion.currentQuestion]?.correctAnswer?.id === touchedButton ? 'correct' : 'wrong'

    const nextButton = () => {

        const payload = {
            userId: currentUser.id,
            quizId: questions.id,
            answered: touchedButton === questions.questions[foundedCurrentQuestion.currentQuestion].correctAnswer.id
        }
        setTouchedButton(null)

        dispatch(userPointsSliceActions.next(payload))

    }
    const skipButton = () => {

        console.log(foundedUser);
        const payload = {
            userId: currentUser.id,
            quizId: questions.id
        }
        dispatch(userPointsSliceActions.skip(payload))
        
    }


    return (

        <>
            {
                foundedUser.quizes[findQuizIndex].id === questions.id && !foundedUser.quizes[findQuizIndex].isFinished &&
                    questions ? <div className={questionsStyles.container}>
                    <div className={questionsStyles.header}>
                        <div></div> {/* Empty div for spacing */}
                        <button disabled={touchedButton} onClick={skipButton}>Skip</button>
                    </div>

                    <h2 className={questionsStyles.title}>{questions.subjectName}</h2>


                    <div className={questionsStyles.innerBar}>
                        <div style={{ width: foundedUser.quizes[findQuizIndex].progressBar+'%' }} className={questionsStyles.progressBar}></div>
                    </div>

                    <div className={questionsStyles.questionNumber}>{foundedCurrentQuestion.currentQuestion + 1 +'/' + questions.questions.length}</div>

                    <div className={questionsStyles.question}>
                        {questions.questions[foundedCurrentQuestion.currentQuestion].question}
                    </div>

                    <div className={questionsStyles.options}>
                        {questions.questions[foundedCurrentQuestion.currentQuestion].options.map(option => {
                            return <button disabled={touchedButton} className={option.id === touchedButton && questionsStyles[ClassName]} onClick={() => answerHandler(option)}>{option.answer}</button>
                        })}
                    </div>
                    {touchedButton && <button className={questionsStyles.Next} onClick={nextButton}>Next</button>}

                    <div className={questionsStyles.footer}>Report question</div>
                </div> : <Finished/>
            }
        </>


    );
};

export default Questions;
