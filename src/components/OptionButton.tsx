interface OptionButtonProps {
  option: string
  isSelected: boolean
  onClick: () => void
  questionNumber: number
}

export default function OptionButton({
  option,
  isSelected,
  onClick,
  questionNumber,
}: OptionButtonProps) {
  return (
    <button
      onClick={onClick}
      type="button"
      className={`w-full text-left p-4 md:p-6 rounded-2xl transition-all duration-300 ease-in-out transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-cyan-500 border-2 ${
        isSelected
          ? 'bg-gradient-to-r from-cyan-300 to-cyan-400 border-cyan-600 text-gray-800 font-semibold shadow-lg hover:shadow-xl hover:scale-105 active:scale-95'
          : 'bg-white border-gray-300 text-gray-700 font-medium hover:bg-cyan-50 hover:border-cyan-400 hover:shadow-md'
      }`}
      aria-pressed={isSelected}
      aria-label={`Option: ${option}`}
      tabIndex={0}
      onKeyPress={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          onClick()
        }
      }}
    >
      <span className="block">{option}</span>
    </button>
  )
}
