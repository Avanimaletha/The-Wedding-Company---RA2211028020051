import Header from '../components/Header'
import MascotCharacter from '../components/MascotCharacter'

interface ResultsPageProps {
  score: number
  onRestart: () => void
}

export default function ResultsPage({ score, onRestart }: ResultsPageProps) {
  const getPerformanceMessage = () => {
    if (score >= 90) return "Outstanding! Excellent work!"
    if (score >= 80) return "Excellent! Great job!"
    if (score >= 70) return "Good work! Keep it up!"
    if (score >= 60) return "Nice try! You're doing well!"
    return "Good effort! Practice makes perfect!"
  }

  const getPerformanceColor = () => {
    if (score >= 80) return "text-green-600"
    if (score >= 60) return "text-blue-600"
    return "text-amber-600"
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-300 via-sky-200 to-cyan-200 flex items-center justify-center p-4 md:p-6 relative overflow-hidden">
      {/* Animated background decoration */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-white opacity-15 rounded-full -translate-x-1/2 -translate-y-1/2 blur-2xl"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-white opacity-15 rounded-full translate-x-1/2 translate-y-1/2 blur-2xl"></div>

      <div className="w-full max-w-2xl mx-auto relative z-10">
        {/* Header */}
        <Header />

        {/* Results Card */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-12 text-center animate-scale-in">
          {/* Motivational text */}
          <p className="text-sm md:text-base font-bold text-gray-700 mb-8 uppercase tracking-widest">
            Keep Learning!
          </p>

          {/* Score display */}
          <div className="mb-10">
            <p className="text-lg md:text-xl text-gray-800 mb-6 font-semibold leading-relaxed">
              Your Final score is
            </p>
            <div className="flex items-baseline justify-center gap-3 mb-6">
              <span className="text-7xl md:text-8xl font-bold bg-gradient-to-r from-cyan-600 to-cyan-700 bg-clip-text text-transparent">
                {score}
              </span>
              <span className="text-4xl md:text-5xl font-bold text-green-500">%</span>
            </div>
          </div>

          {/* Performance message */}
          <div className="mb-10 py-4 px-6 bg-gradient-to-r from-cyan-50 to-blue-50 rounded-2xl border border-cyan-200">
            <p className={`text-lg md:text-xl font-bold ${getPerformanceColor()} transition-colors duration-300`}>
              {getPerformanceMessage()}
            </p>
          </div>

          {/* Restart Button */}
          <button
            onClick={onRestart}
            type="button"
            className="inline-block bg-gradient-to-r from-cyan-300 to-cyan-400 hover:from-cyan-400 hover:to-cyan-500 text-white font-bold py-4 px-10 rounded-2xl transition-all duration-300 ease-in-out transform hover:scale-105 active:scale-95 focus:outline-none focus:ring-2 focus:ring-cyan-500 focus:ring-offset-2 shadow-lg hover:shadow-xl text-lg"
            aria-label="Start quiz again"
          >
            Start Again
          </button>

          {/* Additional encouragement */}
          <p className="text-sm text-gray-600 mt-6 font-medium">
            Take the quiz again to improve your score!
          </p>
        </div>

        {/* Mascot Character */}
        <div className="fixed bottom-8 left-8 hidden md:block z-20">
          <MascotCharacter message={score >= 80 ? "Fantastic!" : "Great effort!"} />
        </div>
      </div>
    </div>
  )
}
