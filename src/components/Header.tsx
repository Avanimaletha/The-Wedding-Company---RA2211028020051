export default function Header() {
  return (
    <div className="mb-8 flex flex-col items-start gap-3 animate-fade-in">
      {/* Title - Italic serif style */}
      <div className="w-full">
        <h1 
          className="text-4xl md:text-5xl lg:text-6xl font-bold text-cyan-900 leading-tight tracking-tight"
          style={{ fontStyle: 'italic', fontFamily: 'Georgia, serif' }}
        >
          Test Your Knowledge
        </h1>
      </div>
      
      {/* Underline accent */}
      <div className="h-1 bg-gradient-to-r from-gray-800 to-gray-400 w-20 rounded-full mt-1"></div>
      
      {/* Subtitle */}
      <p className="text-gray-700 text-sm md:text-base font-medium mt-2">
        Answer all questions to see your results
      </p>
    </div>
  )
}
