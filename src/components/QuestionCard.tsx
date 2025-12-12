interface QuestionCardProps {
  question: string
}

export default function QuestionCard({ question }: QuestionCardProps) {
  return (
    <div className="bg-gradient-to-r from-cyan-100 to-cyan-200 border-2 border-cyan-300 rounded-2xl p-6 md:p-8 text-center animate-slide-in shadow-sm hover:shadow-md transition-shadow duration-300">
      <h2 className="text-xl md:text-2xl font-semibold text-gray-800 leading-relaxed tracking-normal">
        {question}
      </h2>
    </div>
  )
}
