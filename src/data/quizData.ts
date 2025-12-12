export interface QuizQuestion {
  id: number
  question: string
  options: string[]
  correctAnswer: string
}

export const quizData: QuizQuestion[] = [
  {
    id: 1,
    question: "What sound does a cat make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: "Meow-Meow",
  },
  {
    id: 2,
    question: "What sound does a dog make?",
    options: ["Meow-Meow", "Woof-Woof", "Oink-Oink"],
    correctAnswer: "Woof-Woof",
  },
  {
    id: 3,
    question: "What sound does a pig make?",
    options: ["Bhau-Bhau", "Meow-Meow", "Oink-Oink"],
    correctAnswer: "Oink-Oink",
  },
  {
    id: 4,
    question: "What is the capital of France?",
    options: ["Berlin", "Paris", "London"],
    correctAnswer: "Paris",
  },
  {
    id: 5,
    question: "What is the largest planet in our solar system?",
    options: ["Saturn", "Jupiter", "Neptune"],
    correctAnswer: "Jupiter",
  },
]
