import { useState, useEffect } from 'react'
import { Answer } from '../App'
import { getResultType } from '../data/questions'
import PaywallModal from './PaywallModal'

interface ResultPageProps {
  answers: Answer[]
  onRetry: () => void
}

export default function ResultPage({ answers, onRetry }: ResultPageProps) {
  const [showPaywall, setShowPaywall] = useState(false)
  const [isUnlocked, setIsUnlocked] = useState(false)
  const [showAnimation, setShowAnimation] = useState(false)

  const totalScore = answers.reduce((sum, answer) => sum + answer.score, 0)
  const result = getResultType(totalScore)
  const maxScore = 60
  const percentage = Math.round((totalScore / maxScore) * 100)

  useEffect(() => {
    setTimeout(() => setShowAnimation(true), 100)
  }, [])

  const handleUnlock = () => {
    setShowPaywall(true)
  }

  const handleUnlockSuccess = () => {
    setIsUnlocked(true)
    setShowPaywall(false)
  }

  const handleShare = () => {
    const shareText = `我在"父母资格测试"中获得了【${result.title}】的结果！得分 ${totalScore}/${maxScore}，你也来测测看？`
    
    if (navigator.share) {
      navigator.share({
        title: '父母资格测试',
        text: shareText,
        url: window.location.href
      }).catch(() => {})
    } else {
      navigator.clipboard.writeText(shareText + ' ' + window.location.href)
      alert('链接已复制到剪贴板！')
    }
  }

  return (
    <div className="min-h-screen pb-8">
      {/* Header */}
      <header className="py-4 px-4 text-center">
        <h1 className="text-lg font-semibold text-gray-700">测试结果</h1>
      </header>

      {/* Result Card */}
      <main className="px-4">
        {/* Main Result */}
        <div className={`bg-gradient-to-br ${result.color} rounded-3xl p-6 text-white shadow-xl mb-6 transform transition-all duration-700 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="text-center">
            <div className="text-6xl mb-4">{result.emoji}</div>
            <h2 className="text-2xl font-bold mb-2">{result.title}</h2>
            <p className="text-white/90 mb-6">{result.description}</p>
            
            {/* Score */}
            <div className="bg-white/20 rounded-2xl p-4 backdrop-blur">
              <div className="text-4xl font-bold mb-1">{totalScore}<span className="text-xl">/{maxScore}</span></div>
              <div className="text-sm text-white/80">综合得分 · 超越了 {percentage}% 的测试者</div>
            </div>
          </div>
        </div>

        {/* Free Content */}
        <div className={`bg-white rounded-2xl shadow-lg p-5 mb-4 transform transition-all duration-700 delay-100 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <span className="text-xl">✨</span> 你的优势
          </h3>
          <ul className="space-y-2">
            {result.strengths.map((item, index) => (
              <li key={index} className="flex items-start gap-2 text-gray-600">
                <span className="text-green-500 mt-0.5">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Locked Content Preview */}
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden mb-4 transform transition-all duration-700 delay-200 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📈</span> 改进方向
            </h3>
            {isUnlocked ? (
              <ul className="space-y-2">
                {result.improvements.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-600">
                    <span className="text-yellow-500 mt-0.5">!</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="relative">
                <ul className="space-y-2 blur-sm select-none">
                  {result.improvements.slice(0, 2).map((item, index) => (
                    <li key={index} className="flex items-start gap-2 text-gray-600">
                      <span className="text-yellow-500 mt-0.5">!</span>
                      <span>{item}</span>
                    </li>
                  ))}
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-yellow-500 mt-0.5">!</span>
                    <span>更多内容需要解锁查看...</span>
                  </li>
                </ul>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                    <span className="text-gray-600">🔒 解锁查看完整内容</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* More Locked Content */}
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden mb-4 transform transition-all duration-700 delay-300 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">💡</span> 专业建议
            </h3>
            {isUnlocked ? (
              <ul className="space-y-2">
                {result.advice.map((item, index) => (
                  <li key={index} className="flex items-start gap-2 text-gray-600">
                    <span className="text-blue-500 mt-0.5">→</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="relative">
                <ul className="space-y-2 blur-sm select-none">
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-blue-500 mt-0.5">→</span>
                    <span>针对你的情况，我们建议...</span>
                  </li>
                  <li className="flex items-start gap-2 text-gray-600">
                    <span className="text-blue-500 mt-0.5">→</span>
                    <span>在日常生活中，你可以...</span>
                  </li>
                </ul>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                    <span className="text-gray-600">🔒 解锁查看完整内容</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Detailed Analysis - Locked */}
        <div className={`bg-white rounded-2xl shadow-lg overflow-hidden mb-6 transform transition-all duration-700 delay-400 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          <div className="p-5">
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <span className="text-xl">📝</span> 详细分析报告
            </h3>
            {isUnlocked ? (
              <p className="text-gray-600 leading-relaxed">{result.detailedAnalysis}</p>
            ) : (
              <div className="relative">
                <p className="text-gray-600 leading-relaxed blur-sm select-none">
                  {result.detailedAnalysis.slice(0, 100)}...
                </p>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white/90 backdrop-blur-sm rounded-lg px-4 py-2 shadow-lg">
                    <span className="text-gray-600">🔒 解锁查看完整分析</span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className={`space-y-3 transform transition-all duration-700 delay-500 ${showAnimation ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'}`}>
          {!isUnlocked && (
            <button
              onClick={handleUnlock}
              className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-semibold py-4 px-8 rounded-full text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
            >
              🔓 解锁完整报告
            </button>
          )}
          
          <button
            onClick={handleShare}
            className="w-full bg-white text-gray-700 font-semibold py-4 px-8 rounded-full text-lg shadow-md hover:shadow-lg transition-all duration-300 border border-gray-200"
          >
            📤 分享给朋友
          </button>
          
          <button
            onClick={onRetry}
            className="w-full bg-gray-100 text-gray-600 font-medium py-3 px-8 rounded-full transition-all hover:bg-gray-200"
          >
            重新测试
          </button>
        </div>

        {/* Disclaimer */}
        <p className="text-xs text-gray-400 text-center mt-6 px-4">
          * 本测试结果仅供参考和自我反思，不构成专业心理诊断。如有需要，请咨询专业心理咨询师。
        </p>
      </main>

      {/* Paywall Modal */}
      {showPaywall && (
        <PaywallModal 
          onClose={() => setShowPaywall(false)}
          onUnlock={handleUnlockSuccess}
        />
      )}
    </div>
  )
}
