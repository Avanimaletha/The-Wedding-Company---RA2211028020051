import { useState, useEffect } from 'react'
import { QuizQuestion } from '../data/quizData'
import Header from '../components/Header'
import QuestionCard from '../components/QuestionCard'
import OptionButton from '../components/OptionButton'
import NavigationButtons from '../components/NavigationButtons'
import MascotCharacter from '../components/MascotCharacter'

interface QuizPageProps {
  currentQuestion: number
  totalQuestions: number
  question: QuizQuestion
  selectedAnswer?: string
  onAnswerSelect: (answer: string) => void
  onNext: () => void
  onPrevious: () => void
  canGoBack: boolean
  canGoNext: boolean
}

export default function QuizPage({
  currentQuestion,
  totalQuestions,
  question,
  selectedAnswer,
  onAnswerSelect,
  onNext,
  onPrevious,
  canGoBack,
  canGoNext,
}: QuizPageProps) {
  const [isAnimating, setIsAnimating] = useState(false)

  useEffect(() => {
    setIsAnimating(true)
    const timer = setTimeout(() => setIsAnimating(false), 300)
    return () => clearTimeout(timer)
  }, [currentQuestion])

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-300 via-sky-200 to-cyan-200 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      {/* Animated background decorations */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-15 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white opacity-15 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl"></div>
      <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl"></div>

      <div className="w-full max-w-4xl mx-auto relative z-10">
        {/* Header with logo and title */}
        <Header />

        {/* Main content card */}
        <div className={`bg-white rounded-3xl shadow-2xl p-8 md:p-12 transition-all duration-300 ${isAnimating ? 'opacity-70' : 'opacity-100'}`}>
          {/* Question counter and progress bar */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-3">
              <span className="text-sm font-semibold text-cyan-700 uppercase tracking-widest">
                Question {currentQuestion + 1} of {totalQuestions}
              </span>
              <span className="text-xs font-medium text-gray-500">
                {Math.round(((currentQuestion + 1) / totalQuestions) * 100)}%
              </span>
            </div>
            {/* Progress bar */}
            <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
              <div 
                className="h-full bg-gradient-to-r from-cyan-400 to-cyan-500 transition-all duration-500"
                style={{ width: `${((currentQuestion + 1) / totalQuestions) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Question Card */}
          <QuestionCard question={question.question} />

          {/* Options */}
          <div className="space-y-4 my-10">
            {question.options.map((option, index) => (
              <div key={option} className="animate-slide-in" style={{ animationDelay: `${index * 50}ms` }}>
                <OptionButton
                  option={option}
                  isSelected={selectedAnswer === option}
                  onClick={() => onAnswerSelect(option)}
                  questionNumber={currentQuestion + 1}
                />
              </div>
            ))}
          </div>

          {/* Navigation Buttons */}
          <NavigationButtons
            onNext={onNext}
            onPrevious={onPrevious}
            canGoBack={canGoBack}
            canGoNext={canGoNext}
            currentQuestion={currentQuestion}
            totalQuestions={totalQuestions}
          />
        </div>

        {/* Mascot Character - positioned bottom left */}
        <div className="fixed bottom-8 left-8 hidden md:block z-20">
          <MascotCharacter message={currentQuestion === 0 ? "Best of Luck!" : undefined} />
        </div>
      </div>
    </div>
  )
}
