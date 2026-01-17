import React from "react";
import FinishedStyle from "./Finished.module.css";
import {
  FaArrowLeft,
  FaRedo,
  FaEye,
  FaShareAlt,
  FaFilePdf,
  FaHome,
  FaTrophy,
} from "react-icons/fa";
import { useSelector } from "react-redux";

const Finished = () => {

    const currentUser = useSelector( state => state.auth.currentUser); // to get the currentUser from the auth Slice
    console.log(currentUser.email); // and thi is checking to get this users Name and Email
    

    const usersPoints = useSelector(state => state.userPoints.users) // to Access the userPoints
    console.log(usersPoints);


    const currentQuiz  =  useSelector(state => state.question.currentQuiz) // to access the current Quiz Now that are finished .
    console.log(currentQuiz);

    // to access the current Quiz,s finished score yo must take these steps 


    // 1 : to get the userPoint to compare the currentUser id to  the users point list one by one till we get the user poin 


    const foundedUserPoints = usersPoints.find((user) => {
        return user.id === currentUser.id
    })

    console.log(foundedUserPoints);
    

    // 2: to get the current quiz you must compare the currentQuiz id to the userQuizes list one by one til they get the quiz 

    const foundedQuiz = foundedUserPoints.quizes.find((quiz) => {
        return quiz.id === currentQuiz.id
    })

    console.log(foundedQuiz.answered);
    

  return (
    <div className={FinishedStyle.container}>
      {/* Header */}
      <div className={FinishedStyle.header}>
        <FaArrowLeft className={FinishedStyle.backIcon} />
      </div>

      {/* Score Circle */}
      <div className={FinishedStyle.scoreWrapper}>
        <div className={FinishedStyle.scoreCircle}>
          <p className={FinishedStyle.scoreText}>your Score</p>
          <h1 className={FinishedStyle.scoreNumber}>{foundedQuiz.answered / foundedQuiz.questions * 100} pt</h1>
        </div>
      </div>

      {/* Stats Card */}
      <div className={FinishedStyle.card}>
        <div className={FinishedStyle.stat}>
          <span className={`${FinishedStyle.dot} ${FinishedStyle.yellow}`}></span>
          <div>
            <h4>100%</h4>
            <p>Completion</p>
          </div>
        </div>

        <div className={FinishedStyle.stat}>
          <span className={`${FinishedStyle.dot} ${FinishedStyle.orange}`}></span>
          <div>
            <h4>{foundedQuiz.questions}</h4>
            <p>Total Question</p>
          </div>
        </div>

        <div className={FinishedStyle.stat}>
          <span className={`${FinishedStyle.dot} ${FinishedStyle.green}`}></span>
          <div>
            <h4>{foundedQuiz.answered}</h4>
            <p>Correct</p>
          </div>
        </div>

        <div className={FinishedStyle.stat}>
          <span className={`${FinishedStyle.dot} ${FinishedStyle.red}`}></span>
          <div>
            <h4>{foundedQuiz.questions - foundedQuiz.answered}</h4>
            <p>Wrong</p>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className={FinishedStyle.actions}>
        <div className={FinishedStyle.actionItem}>
          <FaRedo />
          <p>Play Again</p>
        </div>

        <div className={FinishedStyle.actionItem}>
          <FaEye />
          <p>Review Answer</p>
        </div>

        <div className={FinishedStyle.actionItem}>
          <FaShareAlt />
          <p>Share Score</p>
        </div>
      </div>

      {/* Bottom Menu */}
      <div className={FinishedStyle.bottomMenu}>
        <div>
          <FaFilePdf />
          <p>Generate PDF</p>
        </div>
        <div>
          <FaHome />
          <p>Home</p>
        </div>
        <div>
          <FaTrophy />
          <p>Leaderboard</p>
        </div>
      </div>
    </div>
  );
};

export default Finished;
