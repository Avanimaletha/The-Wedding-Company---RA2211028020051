import { useState } from 'react'
import QuizPage from './pages/QuizPage'
import ResultsPage from './pages/ResultsPage'
import { quizData } from './data/quizData'

export interface Answer {
  questionIndex: number
  selectedAnswer: string
}

function App() {
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  const [showResults, setShowResults] = useState(false)
  const [score, setScore] = useState(0)

  const handleAnswerSelect = (answer: string) => {
    const newAnswers = [...answers]
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionIndex === currentQuestion)
    
    if (existingAnswerIndex >= 0) {
      newAnswers[existingAnswerIndex].selectedAnswer = answer
    } else {
      newAnswers.push({
        questionIndex: currentQuestion,
        selectedAnswer: answer,
      })
    }
    
    setAnswers(newAnswers)
  }

  const handleNext = () => {
    if (currentQuestion < quizData.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      calculateScore()
    }
  }

  const handlePrevious = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1)
    }
  }

  const calculateScore = () => {
    let correct = 0
    answers.forEach(answer => {
      if (quizData[answer.questionIndex].correctAnswer === answer.selectedAnswer) {
        correct++
      }
    })
    const percentage = Math.round((correct / quizData.length) * 100)
    setScore(percentage)
    setShowResults(true)
  }

  const handleRestartQuiz = () => {
    setCurrentQuestion(0)
    setAnswers([])
    setShowResults(false)
    setScore(0)
  }

  if (showResults) {
    return <ResultsPage score={score} onRestart={handleRestartQuiz} />
  }

  return (
    <QuizPage
      currentQuestion={currentQuestion}
      totalQuestions={quizData.length}
      question={quizData[currentQuestion]}
      selectedAnswer={answers.find(a => a.questionIndex === currentQuestion)?.selectedAnswer}
      onAnswerSelect={handleAnswerSelect}
      onNext={handleNext}
      onPrevious={handlePrevious}
      canGoBack={currentQuestion > 0}
      canGoNext={answers.some(a => a.questionIndex === currentQuestion)}
    />
  )
}

export default App
