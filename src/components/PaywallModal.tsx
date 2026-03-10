import { useState } from 'react'

interface PaywallModalProps {
  onClose: () => void
  onUnlock: () => void
}

export default function PaywallModal({ onClose, onUnlock }: PaywallModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<'ad' | 'pay'>('ad')
  const [isWatchingAd, setIsWatchingAd] = useState(false)
  const [adProgress, setAdProgress] = useState(0)
  const [showPayment, setShowPayment] = useState(false)

  const handleWatchAd = () => {
    setIsWatchingAd(true)
    setAdProgress(0)

    // Simulate watching an ad
    const interval = setInterval(() => {
      setAdProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval)
          setTimeout(() => {
            onUnlock()
          }, 500)
          return 100
        }
        return prev + 2
      })
    }, 100)
  }

  const handlePay = () => {
    setShowPayment(true)
  }

  const handlePaymentComplete = () => {
    // Simulate payment completion
    setTimeout(() => {
      onUnlock()
    }, 500)
  }

  if (showPayment) {
    return (
      <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
        
        <div className="relative bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 animate-slide-up">
          <button 
            onClick={() => setShowPayment(false)}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          <div className="text-center mb-6">
            <div className="text-4xl mb-3">💳</div>
            <h3 className="text-xl font-bold text-gray-800">选择支付方式</h3>
            <p className="text-gray-500 text-sm mt-1">支付 ¥1.99 解锁完整报告</p>
          </div>

          {/* Payment Options */}
          <div className="space-y-3 mb-6">
            <button className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-green-500 bg-green-50 hover:bg-green-100 transition-all">
              <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">💚</span>
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-800">微信支付</div>
                <div className="text-xs text-gray-500">推荐使用</div>
              </div>
              <div className="text-green-600 font-bold">¥1.99</div>
            </button>

            <button className="w-full flex items-center gap-4 p-4 rounded-xl border-2 border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-all">
              <div className="w-10 h-10 bg-blue-500 rounded-lg flex items-center justify-center">
                <span className="text-white text-xl">💙</span>
              </div>
              <div className="flex-1 text-left">
                <div className="font-medium text-gray-800">支付宝</div>
                <div className="text-xs text-gray-500">安全快捷</div>
              </div>
              <div className="text-gray-600 font-bold">¥1.99</div>
            </button>
          </div>

          {/* Demo: Simulate Payment */}
          <button
            onClick={handlePaymentComplete}
            className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold py-4 rounded-full shadow-lg hover:shadow-xl transition-all"
          >
            确认支付 ¥1.99
          </button>

          <p className="text-xs text-gray-400 text-center mt-4">
            * 演示版本，点击即可解锁
          </p>
        </div>
      </div>
    )
  }

  if (isWatchingAd) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black">
        <div className="w-full max-w-md p-6 text-center">
          {/* Fake Ad */}
          <div className="bg-gradient-to-br from-indigo-600 to-purple-700 rounded-2xl p-8 mb-6">
            <div className="text-6xl mb-4">📚</div>
            <h3 className="text-2xl font-bold text-white mb-2">亲子教育精品课程</h3>
            <p className="text-white/80 mb-4">掌握科学育儿方法<br />培养优秀孩子</p>
            <div className="bg-white/20 rounded-full px-4 py-2 inline-block">
              <span className="text-white font-medium">限时特惠 ¥99</span>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-4">
            <div className="flex justify-between text-white/60 text-sm mb-2">
              <span>观看广告中...</span>
              <span>{Math.floor(adProgress / 20)}s / 5s</span>
            </div>
            <div className="w-full bg-white/20 rounded-full h-2">
              <div 
                className="bg-gradient-to-r from-green-400 to-emerald-500 h-2 rounded-full transition-all duration-100"
                style={{ width: `${adProgress}%` }}
              />
            </div>
          </div>

          {adProgress >= 100 && (
            <div className="text-green-400 font-medium animate-pulse">
              ✓ 广告观看完成，正在解锁...
            </div>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center">
      <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={onClose} />
      
      <div className="relative bg-white w-full sm:max-w-md rounded-t-3xl sm:rounded-3xl p-6 animate-slide-up">
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-600"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="text-4xl mb-3">🔓</div>
          <h3 className="text-xl font-bold text-gray-800">解锁完整分析报告</h3>
          <p className="text-gray-500 text-sm mt-1">获取专业改进建议和详细分析</p>
        </div>

        {/* What you'll get */}
        <div className="bg-purple-50 rounded-xl p-4 mb-6">
          <h4 className="font-medium text-purple-800 mb-3">解锁后你将获得：</h4>
          <ul className="space-y-2">
            <li className="flex items-center gap-2 text-sm text-purple-700">
              <span className="text-purple-500">✓</span>
              个性化改进方向分析
            </li>
            <li className="flex items-center gap-2 text-sm text-purple-700">
              <span className="text-purple-500">✓</span>
              专业亲子教育建议
            </li>
            <li className="flex items-center gap-2 text-sm text-purple-700">
              <span className="text-purple-500">✓</span>
              详细测试结果解读
            </li>
            <li className="flex items-center gap-2 text-sm text-purple-700">
              <span className="text-purple-500">✓</span>
              推荐学习资源
            </li>
          </ul>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-6">
          {/* Free with Ad */}
          <button
            onClick={() => setSelectedPlan('ad')}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              selectedPlan === 'ad' 
                ? 'border-purple-500 bg-purple-50' 
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedPlan === 'ad' ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
            }`}>
              {selectedPlan === 'ad' && (
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-800">观看广告解锁</span>
                <span className="bg-green-100 text-green-700 text-xs px-2 py-0.5 rounded-full">免费</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">观看5秒广告，免费解锁全部内容</p>
            </div>
            <span className="text-2xl">📺</span>
          </button>

          {/* Paid */}
          <button
            onClick={() => setSelectedPlan('pay')}
            className={`w-full flex items-center gap-4 p-4 rounded-xl border-2 transition-all ${
              selectedPlan === 'pay' 
                ? 'border-purple-500 bg-purple-50' 
                : 'border-gray-200 hover:border-purple-300'
            }`}
          >
            <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
              selectedPlan === 'pay' ? 'border-purple-500 bg-purple-500' : 'border-gray-300'
            }`}>
              {selectedPlan === 'pay' && (
                <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                </svg>
              )}
            </div>
            <div className="flex-1 text-left">
              <div className="flex items-center gap-2">
                <span className="font-medium text-gray-800">付费解锁</span>
                <span className="bg-orange-100 text-orange-700 text-xs px-2 py-0.5 rounded-full">推荐</span>
              </div>
              <p className="text-xs text-gray-500 mt-0.5">无广告，永久保存报告</p>
            </div>
            <div className="text-right">
              <div className="text-lg font-bold text-purple-600">¥1.99</div>
              <div className="text-xs text-gray-400 line-through">¥9.9</div>
            </div>
          </button>
        </div>

        {/* CTA */}
        <button
          onClick={selectedPlan === 'ad' ? handleWatchAd : handlePay}
          className="w-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 text-white font-semibold py-4 rounded-full text-lg shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
        >
          {selectedPlan === 'ad' ? '📺 观看广告解锁' : '💳 立即支付 ¥1.99'}
        </button>

        <p className="text-xs text-gray-400 text-center mt-4">
          支付即表示同意 <span className="text-purple-500">用户协议</span> 和 <span className="text-purple-500">隐私政策</span>
        </p>
      </div>
    </div>
  )
}
