import { useState } from "react";
import "../styles/Home.css";
import Spline from '@splinetool/react-spline';



const QuestionAnswerLists = {
  questionOne: {
    question: "What is the capital city of France?",
    answers: ["A. Berlin", "B. Madrid", "C. Paris", "D. Rome"],
    correctIndex: 2,
  },
  questionTwo: {
    question: "Which planet is known as the Red Planet?",
    answers: ["A. Earth", "B. Venus", "C. Mars", "D. Jupiter"],
    correctIndex: 2,
  },
  questionThree: {
    question: "What is the largest mammal in the world?",
    answers: ["A. Elephant", "B. Blue Whale", "C. Giraffe", "D. Orca"],
    correctIndex: 1,
  },
  questionFour: {
    question: "Which language is primarily spoken in Brazil?",
    answers: ["A. Spanish", "B. French", "C. Portuguese", "D. Italian"],
    correctIndex: 2,
  },
  questionFive: {
    question: "What gas do plants absorb from the atmosphere?",
    answers: ["A. Oxygen", "B. Nitrogen", "C. Hydrogen", "D. Carbon Dioxide"],
    correctIndex: 3,
  },
  questionSix: {
    question: "How many continents are there on Earth?",
    answers: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctIndex: 2,
  },
  questionSeven: {
    question: "What is the chemical symbol for water?",
    answers: ["A. CO2", "B. H2O", "C. O2", "D. NaCl"],
    correctIndex: 1,
  },
  questionEight: {
    question: "Who wrote 'Romeo and Juliet'?",
    answers: ["A. Charles Dickens", "B. William Shakespeare", "C. Jane Austen", "D. Mark Twain"],
    correctIndex: 1,
  },
  questionNine: {
    question: "What is the hardest natural substance on Earth?",
    answers: ["A. Gold", "B. Iron", "C. Diamond", "D. Quartz"],
    correctIndex: 2,
  },
  questionTen: {
    question: "How many sides does a hexagon have?",
    answers: ["A. 5", "B. 6", "C. 7", "D. 8"],
    correctIndex: 1,
  },
};


function Home() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); // ✅ use state here
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [previousUserScore, setPreviousUserScore] = useState(0);
  const [numberOfQuestion, setNumberOfQuestion] = useState(1); 

  const questionKeys = Object.keys(QuestionAnswerLists);
  const questionObject = QuestionAnswerLists[questionKeys[currentQuestionIndex]];
  

  const handleClickNextButton = () => {
    if (selectedAnswer !== null) {
      if (currentQuestionIndex < questionKeys.length - 1) {
        setNumberOfQuestion(numberOfQuestion + 1);
        setCurrentQuestionIndex(currentQuestionIndex + 1); // ✅ update state
        setSelectedAnswer(null);
      } else {
        alert(`Congratulations! You’ve successfully completed the quiz with ${previousUserScore}/10`);
      }
    } else {
      alert("Please answer the question before proceeding.")
    }

  };
  const handleClick = (index) => {
    if (selectedAnswer !== null) return; 

    setSelectedAnswer(index);
    if (index === questionObject.correctIndex) {
        setPreviousUserScore(previousUserScore + 1);
    }
  }


  
  return (
    <>
      <div className="spline-background">
        <Spline scene="https://prod.spline.design/bufa6eZhfAIqXmQn/scene.splinecode"/>
      </div>

      <div className="main-outer-wrapper">
        <div className="user-info-container">
          <div className="user-info-score-container">
            <p>Your Score: {previousUserScore}</p>
          </div>  
          <div className="user-info-score-container">
            <p>{numberOfQuestion}/10</p>
          </div>
        </div>
        <div className="question-container">
          <p>{questionObject.question}</p>
        </div>

        <div className="answer-container">
          {questionObject.answers.map((answer, index) => {
            let className = "individual-answer-container";

            if (selectedAnswer === index) {
                className =
                    index === questionObject.correctIndex
                        ? "individual-answer-container-true"
                        : "individual-answer-container-false";
            }

            return (
              <div className={className} key={index} onClick={() => handleClick(index)}>
                <p>{answer}</p>
              </div>
            );
          })}
        </div>
          <div className="next-question-button-container">




            <button class="cta" onClick={handleClickNextButton}>
              <span class="hover-underline-animation"> Next Question </span>
              <svg
                id="arrow-horizontal"
                xmlns="http://www.w3.org/2000/svg"
                width="30"
                height="10"
                viewBox="0 0 46 16"
              >
                <path
                  id="Path_10"
                  data-name="Path 10"
                  d="M8,0,6.545,1.455l5.506,5.506H-30V9.039H12.052L6.545,14.545,8,16l8-8Z"
                  transform="translate(30)"
                ></path>
              </svg>
            </button>


          </div>  
        
      </div>
      
      
      
    </>
  );
}

export default Home;
