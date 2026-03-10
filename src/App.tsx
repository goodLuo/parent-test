import { useState } from 'react'
import HomePage from './components/HomePage'
import QuizPage from './components/QuizPage'
import ResultPage from './components/ResultPage'

export type PageType = 'home' | 'quiz' | 'result'

export interface Answer {
  questionId: number
  type: 'single' | 'multiple' | 'boolean'
  // 单选题：选择的索引
  selectedIndex?: number
  // 多选题：选择的索引数组
  selectedIndices?: number[]
  // 判断题：选择的布尔值
  booleanValue?: boolean
  // 得分
  score: number
}

function App() {
  const [currentPage, setCurrentPage] = useState<PageType>('home')
  const [answers, setAnswers] = useState<Answer[]>([])

  const handleStartQuiz = () => {
    setAnswers([])
    setCurrentPage('quiz')
  }

  const handleQuizComplete = (quizAnswers: Answer[]) => {
    setAnswers(quizAnswers)
    setCurrentPage('result')
  }

  const handleRetry = () => {
    setAnswers([])
    setCurrentPage('home')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-pink-50 to-orange-50">
      {currentPage === 'home' && <HomePage onStart={handleStartQuiz} />}
      {currentPage === 'quiz' && <QuizPage onComplete={handleQuizComplete} />}
      {currentPage === 'result' && <ResultPage answers={answers} onRetry={handleRetry} />}
    </div>
  )
}

export default App
