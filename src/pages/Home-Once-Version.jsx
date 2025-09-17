import { useState } from "react";
import "../styles/Home.css";

const QuestionAnswerLists = {
  questionOne: {
    question: "How many legs does a cat have?",
    answers: ["A. 2", "B. 3", "C. 5", "D. 4"],
    correctIndex: 3,
  },
  questionTwo: {
    question: "How many legs does a human have?",
    answers: ["A. 2", "B. 3", "C. 1", "D. 4"],
    correctIndex: 0,
  },
  questionThree: {
    question: "How many houses does a human have?",
    answers: ["A. 2", "B. 3", "C. 1", "D. 4"],
    correctIndex: 0,
  },
};

function HomeOnceVersion() {
  const [selectedAnswers, setSelectedAnswers] = useState({});

  const handleClick = (questionKey, index) => {
    setSelectedAnswers((prev) => ({
      ...prev,
      [questionKey]: index,
    }));
  };

  let userScore = 0;
  let currentQuestionIndex = 0;

  return (
    <div className="main-outer-wrapper">
        {Object.entries(QuestionAnswerLists).map(([questionKey, questionObject]) => {
            const selectedAnswer = selectedAnswers[questionKey];
            return (
                <div className="question-container" key={questionKey}>
                    <p>{questionObject.question}</p>

                    {questionObject.answers.map((answer, index) => {
                        let className = "individual-answer-container";

                        if (selectedAnswer === index) {
                            className =
                            index === questionObject.correctIndex
                                ? "individual-answer-container-true"
                                : "individual-answer-container-false";

                            if (index === questionObject.correctIndex) {
                                userScore = userScore + 1
                            }
                        }

                        return (
                            <div
                                className={className}
                                key={index}
                                onClick={() => handleClick(questionKey, index)}
                            >
                            <p>{answer}</p>
                            </div>
                        );
                    })}
                    <button key={questionKey+'Button'}>Next Question</button>
                </div>
            );
        })}
        <div className="score-container">
             <p>User Score: {userScore}</p>

        </div>
    </div>
  );
}

export default HomeOnceVersion;
