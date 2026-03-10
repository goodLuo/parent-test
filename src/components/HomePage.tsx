import { useState, useEffect } from 'react'
import { questions } from '../data/questions'

interface HomePageProps {
  onStart: () => void
}

export default function HomePage({ onStart }: HomePageProps) {
  const [showStats, setShowStats] = useState(false)
  const questionCount = questions.length

  useEffect(() => {
    const timer = setTimeout(() => setShowStats(true), 500)
    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="py-4 px-4 text-center">
        <span className="text-xs text-gray-500 bg-white/50 px-3 py-1 rounded-full">
          🔥 已有 128,439 人完成测试
        </span>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 pb-8">
        {/* Icon */}
        <div className="text-7xl mb-6 animate-bounce">
          👨‍👩‍👧‍👦
        </div>

        {/* Title */}
        <h1 className="text-2xl md:text-3xl font-bold text-gray-800 text-center mb-3">
          父母资格测试
        </h1>
        
        <p className="text-gray-600 text-center mb-6 max-w-md">
          "有些人，真的不配做父母"<br />
          <span className="text-sm text-gray-500">你是否具备成为合格父母的素质？</span>
        </p>

        {/* Stats Cards */}
        <div className={`grid grid-cols-3 gap-3 mb-8 w-full max-w-sm transition-all duration-700 ${showStats ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
          <div className="bg-white/70 backdrop-blur rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-purple-600">{questionCount}</div>
            <div className="text-xs text-gray-500">道题目</div>
          </div>
          <div className="bg-white/70 backdrop-blur rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-pink-600">5</div>
            <div className="text-xs text-gray-500">分钟</div>
          </div>
          <div className="bg-white/70 backdrop-blur rounded-xl p-3 text-center shadow-sm">
            <div className="text-2xl font-bold text-orange-600">4</div>
            <div className="text-xs text-gray-500">种结果</div>
          </div>
        </div>

        {/* Features */}
        <div className="space-y-3 mb-8 w-full max-w-sm">
          <div className="flex items-center gap-3 bg-white/50 rounded-lg p-3">
            <span className="text-2xl">🎯</span>
            <div>
              <div className="font-medium text-gray-800 text-sm">多元题型设计</div>
              <div className="text-xs text-gray-500">单选、多选、判断题，全面评估</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/50 rounded-lg p-3">
            <span className="text-2xl">📊</span>
            <div>
              <div className="font-medium text-gray-800 text-sm">详细分析报告</div>
              <div className="text-xs text-gray-500">了解自己的优势与改进方向</div>
            </div>
          </div>
          <div className="flex items-center gap-3 bg-white/50 rounded-lg p-3">
            <span className="text-2xl">💡</span>
            <div>
              <div className="font-medium text-gray-800 text-sm">实用改进建议</div>
              <div className="text-xs text-gray-500">获取专业的亲子教育指导</div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        <button
          onClick={onStart}
          className="w-full max-w-sm bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-semibold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          开始测试 →
        </button>

        <p className="text-xs text-gray-400 mt-4 text-center">
          * 本测试仅供参考，不构成专业心理诊断
        </p>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-gray-400">
        <p>💝 愿每个孩子都被温柔以待</p>
      </footer>
    </div>
  )
}
