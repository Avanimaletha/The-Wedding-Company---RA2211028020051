interface NavigationButtonsProps {
  onNext: () => void
  onPrevious: () => void
  canGoBack: boolean
  canGoNext: boolean
  currentQuestion: number
  totalQuestions: number
}

export default function NavigationButtons({
  onNext,
  onPrevious,
  canGoBack,
  canGoNext,
  currentQuestion,
  totalQuestions,
}: NavigationButtonsProps) {
  const isLastQuestion = currentQuestion + 1 === totalQuestions
  
  return (
    <div className="flex justify-center items-center gap-6 mt-12 animate-fade-in">
      {/* Previous Button */}
      <button
        onClick={onPrevious}
        disabled={!canGoBack}
        type="button"
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 ${
          canGoBack
            ? 'bg-gradient-to-br from-cyan-300 to-cyan-400 hover:from-cyan-400 hover:to-cyan-500 text-white hover:scale-110 active:scale-95 cursor-pointer shadow-lg hover:shadow-xl'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
        }`}
        aria-label="Previous question"
        title={canGoBack ? "Go to previous question" : "No previous question"}
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
        </svg>
      </button>

      {/* Question indicator */}
      <div className="flex flex-col items-center gap-1">
        <span className="text-xl md:text-2xl font-bold text-cyan-700">
          {currentQuestion + 1}
        </span>
        <span className="text-xs text-gray-600 font-semibold uppercase tracking-wider">
          of {totalQuestions}
        </span>
      </div>

      {/* Next Button */}
      <button
        onClick={onNext}
        disabled={!canGoNext}
        type="button"
        className={`w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 ${
          canGoNext
            ? 'bg-gradient-to-br from-cyan-300 to-cyan-400 hover:from-cyan-400 hover:to-cyan-500 text-white hover:scale-110 active:scale-95 cursor-pointer shadow-lg hover:shadow-xl'
            : 'bg-gray-200 text-gray-400 cursor-not-allowed opacity-50'
        }`}
        aria-label={isLastQuestion && canGoNext ? "Submit quiz" : "Next question"}
        title={canGoNext ? (isLastQuestion ? "Submit quiz" : "Go to next question") : "Select an answer first"}
      >
        <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
          <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
        </svg>
      </button>
    </div>
  )
}
