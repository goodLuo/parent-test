import { useState, useEffect, useCallback } from 'react'
import { questions, SingleChoiceQuestion, MultipleChoiceQuestion, BooleanQuestion } from '../data/questions'
import { Answer } from '../App'

interface QuizPageProps {
  onComplete: (answers: Answer[]) => void
}

export default function QuizPage({ onComplete }: QuizPageProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState<Answer[]>([])
  
  // 单选题选中的索引
  const [selectedSingle, setSelectedSingle] = useState<number | null>(null)
  // 多选题选中的索引数组
  const [selectedMultiple, setSelectedMultiple] = useState<number[]>([])
  // 判断题选择
  const [selectedBoolean, setSelectedBoolean] = useState<boolean | null>(null)
  
  const [isTransitioning, setIsTransitioning] = useState(false)
  // 多选题确认状态
  const [multipleConfirmed, setMultipleConfirmed] = useState(false)
  // 显示自动跳转提示
  const [showAutoNextHint, setShowAutoNextHint] = useState(false)
  // 答题卡展开状态
  const [showAnswerCard, setShowAnswerCard] = useState(false)

  const currentQuestion = questions[currentIndex]
  const progress = ((currentIndex) / questions.length) * 100

  // 判断当前题目是否已作答
  const isAnswered = useCallback((): boolean => {
    switch (currentQuestion.type) {
      case 'single':
        return selectedSingle !== null
      case 'multiple':
        const minSelect = (currentQuestion as MultipleChoiceQuestion).minSelect || 1
        return selectedMultiple.length >= minSelect && multipleConfirmed
      case 'boolean':
        return selectedBoolean !== null
      default:
        return false
    }
  }, [currentQuestion, selectedSingle, selectedMultiple, selectedBoolean, multipleConfirmed])

  // 计算当前题目得分
  const calculateScore = useCallback((): number => {
    switch (currentQuestion.type) {
      case 'single': {
        const q = currentQuestion as SingleChoiceQuestion
        return selectedSingle !== null ? q.options[selectedSingle].score : 0
      }
      case 'multiple': {
        const q = currentQuestion as MultipleChoiceQuestion
        return selectedMultiple.reduce((sum, idx) => sum + q.options[idx].score, 0)
      }
      case 'boolean': {
        const q = currentQuestion as BooleanQuestion
        if (selectedBoolean === null) return 0
        return selectedBoolean ? q.trueScore : q.falseScore
      }
      default:
        return 0
    }
  }, [currentQuestion, selectedSingle, selectedMultiple, selectedBoolean])

  // 恢复答案选择
  const restoreAnswer = useCallback((answer: Answer, question: typeof currentQuestion) => {
    if (question.type === 'single' && answer.selectedIndex !== undefined) {
      setSelectedSingle(answer.selectedIndex)
      setSelectedMultiple([])
      setSelectedBoolean(null)
      setMultipleConfirmed(false)
    } else if (question.type === 'multiple' && answer.selectedIndices) {
      setSelectedMultiple(answer.selectedIndices)
      setSelectedSingle(null)
      setSelectedBoolean(null)
      setMultipleConfirmed(true)
    } else if (question.type === 'boolean' && answer.booleanValue !== undefined) {
      setSelectedBoolean(answer.booleanValue)
      setSelectedSingle(null)
      setSelectedMultiple([])
      setMultipleConfirmed(false)
    }
  }, [])

  // 重置选择状态
  const resetSelections = useCallback(() => {
    setSelectedSingle(null)
    setSelectedMultiple([])
    setSelectedBoolean(null)
    setMultipleConfirmed(false)
  }, [])

  // 最后一题完成提示
  const [showLastQuestionHint, setShowLastQuestionHint] = useState(false)

  // 自动跳转到下一题（最后一题不自动提交）
  const autoNext = useCallback(() => {
    if (isTransitioning) return

    const newAnswer: Answer = {
      questionId: currentQuestion.id,
      type: currentQuestion.type,
      score: calculateScore()
    }

    // 根据题型添加具体的选择信息
    if (currentQuestion.type === 'single') {
      newAnswer.selectedIndex = selectedSingle!
    } else if (currentQuestion.type === 'multiple') {
      newAnswer.selectedIndices = [...selectedMultiple]
    } else if (currentQuestion.type === 'boolean') {
      newAnswer.booleanValue = selectedBoolean!
    }

    // 检查是否已有该题的答案（返回修改的情况）
    const existingAnswerIndex = answers.findIndex(a => a.questionId === currentQuestion.id)
    let newAnswers: Answer[]
    
    if (existingAnswerIndex >= 0) {
      // 更新已有答案
      newAnswers = [...answers]
      newAnswers[existingAnswerIndex] = newAnswer
    } else {
      // 添加新答案
      newAnswers = [...answers, newAnswer]
    }
    
    setAnswers(newAnswers)

    // 如果是最后一题，不自动提交，显示完成提示
    if (currentIndex === questions.length - 1) {
      setShowLastQuestionHint(true)
      // 3秒后隐藏提示
      setTimeout(() => {
        setShowLastQuestionHint(false)
      }, 3000)
      return
    }

    // 不是最后一题，执行自动跳转
    setIsTransitioning(true)
    setShowAutoNextHint(true)

    setTimeout(() => {
      setShowAutoNextHint(false)
      setCurrentIndex(currentIndex + 1)
      // 检查下一题是否已有答案（返回修改后再往后的情况）
      const nextQuestionId = questions[currentIndex + 1].id
      const nextAnswer = newAnswers.find(a => a.questionId === nextQuestionId)
      
      if (nextAnswer) {
        // 恢复之前的选择
        restoreAnswer(nextAnswer, questions[currentIndex + 1])
      } else {
        // 重置选择状态
        resetSelections()
      }
      setIsTransitioning(false)
    }, 400)
  }, [currentIndex, currentQuestion, selectedSingle, selectedMultiple, selectedBoolean, answers, calculateScore, isTransitioning, restoreAnswer, resetSelections])

  // 跳转到指定题目
  const jumpToQuestion = useCallback((targetIndex: number) => {
    if (targetIndex === currentIndex || isTransitioning) return
    
    // 如果当前题目已作答，先保存答案
    if (isAnswered() || (currentQuestion.type === 'multiple' && selectedMultiple.length > 0)) {
      const newAnswer: Answer = {
        questionId: currentQuestion.id,
        type: currentQuestion.type,
        score: calculateScore()
      }

      if (currentQuestion.type === 'single') {
        newAnswer.selectedIndex = selectedSingle!
      } else if (currentQuestion.type === 'multiple') {
        newAnswer.selectedIndices = [...selectedMultiple]
      } else if (currentQuestion.type === 'boolean') {
        newAnswer.booleanValue = selectedBoolean!
      }

      const existingAnswerIndex = answers.findIndex(a => a.questionId === currentQuestion.id)
      if (existingAnswerIndex >= 0) {
        const newAnswers = [...answers]
        newAnswers[existingAnswerIndex] = newAnswer
        setAnswers(newAnswers)
      } else if (isAnswered()) {
        setAnswers([...answers, newAnswer])
      }
    }

    // 跳转到目标题目
    const targetQuestion = questions[targetIndex]
    const targetAnswer = answers.find(a => a.questionId === targetQuestion.id)
    
    if (targetAnswer) {
      restoreAnswer(targetAnswer, targetQuestion)
    } else {
      resetSelections()
    }
    
    setCurrentIndex(targetIndex)
    setShowAnswerCard(false)
  }, [currentIndex, currentQuestion, isTransitioning, isAnswered, selectedSingle, selectedMultiple, selectedBoolean, answers, calculateScore, restoreAnswer, resetSelections])

  // 单选题和判断题：选择后自动跳转
  useEffect(() => {
    if (currentQuestion.type === 'single' && selectedSingle !== null && !isTransitioning) {
      // 延迟一下让用户看到选中效果
      const timer = setTimeout(() => {
        autoNext()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [selectedSingle, currentQuestion.type, isTransitioning, autoNext])

  useEffect(() => {
    if (currentQuestion.type === 'boolean' && selectedBoolean !== null && !isTransitioning) {
      const timer = setTimeout(() => {
        autoNext()
      }, 500)
      return () => clearTimeout(timer)
    }
  }, [selectedBoolean, currentQuestion.type, isTransitioning, autoNext])

  // 处理单选
  const handleSelectSingle = (index: number) => {
    if (isTransitioning) return
    setSelectedSingle(index)
  }

  // 处理多选
  const handleSelectMultiple = (index: number) => {
    if (isTransitioning) return
    const q = currentQuestion as MultipleChoiceQuestion
    const maxSelect = q.maxSelect || q.options.length

    if (selectedMultiple.includes(index)) {
      setSelectedMultiple(selectedMultiple.filter(i => i !== index))
      setMultipleConfirmed(false)
    } else {
      if (selectedMultiple.length < maxSelect) {
        setSelectedMultiple([...selectedMultiple, index])
        setMultipleConfirmed(false)
      }
    }
  }

  // 多选题确认
  const handleConfirmMultiple = () => {
    const q = currentQuestion as MultipleChoiceQuestion
    const minSelect = q.minSelect || 1
    if (selectedMultiple.length >= minSelect) {
      setMultipleConfirmed(true)
      setTimeout(() => {
        autoNext()
      }, 300)
    }
  }

  // 处理判断题
  const handleSelectBoolean = (value: boolean) => {
    if (isTransitioning) return
    setSelectedBoolean(value)
  }

  // 上一题
  const handlePrevious = () => {
    if (currentIndex > 0 && !isTransitioning) {
      jumpToQuestion(currentIndex - 1)
    }
  }

  // 手动下一题（用于多选题确认后或修改答案后）
  const handleNext = () => {
    if (isTransitioning) return
    
    // 对于多选题，需要先确认
    if (currentQuestion.type === 'multiple' && !multipleConfirmed) {
      handleConfirmMultiple()
      return
    }

    if (!isAnswered()) return
    autoNext()
  }

  // 检查某题是否已作答
  const isQuestionAnswered = (questionId: number): boolean => {
    return answers.some(a => a.questionId === questionId)
  }

  // 获取已完成题目数量
  const getCompletedCount = (): number => {
    return answers.length
  }

  // 渲染答题卡
  const renderAnswerCard = () => {
    const typeColors = {
      single: 'border-blue-300',
      multiple: 'border-purple-300',
      boolean: 'border-green-300'
    }

    return (
      <>
        {/* 遮罩层 */}
        <div 
          className={`fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${showAnswerCard ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
          onClick={() => setShowAnswerCard(false)}
        />
        
        {/* 答题卡面板 */}
        <div className={`fixed bottom-0 left-0 right-0 bg-white rounded-t-3xl z-50 transition-transform duration-300 ease-out ${showAnswerCard ? 'translate-y-0' : 'translate-y-full'}`}>
          {/* 拖拽指示条 */}
          <div className="flex justify-center pt-3 pb-2">
            <div className="w-12 h-1.5 bg-gray-300 rounded-full" />
          </div>
          
          {/* 标题栏 */}
          <div className="flex items-center justify-between px-5 pb-3 border-b border-gray-100">
            <div>
              <h3 className="text-lg font-semibold text-gray-800">答题卡</h3>
              <p className="text-sm text-gray-500">
                已完成 <span className="text-purple-600 font-medium">{getCompletedCount()}</span> / {questions.length} 题
              </p>
            </div>
            <button 
              onClick={() => setShowAnswerCard(false)}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors"
            >
              <svg className="w-6 h-6 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* 图例 */}
          <div className="flex items-center justify-center gap-4 px-5 py-3 bg-gray-50 text-xs">
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-gradient-to-r from-purple-500 to-pink-500" />
              <span className="text-gray-600">当前</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-green-500" />
              <span className="text-gray-600">已答</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="w-4 h-4 rounded bg-gray-200 border border-gray-300" />
              <span className="text-gray-600">未答</span>
            </div>
          </div>
          
          {/* 题目网格 */}
          <div className="p-5 max-h-[50vh] overflow-y-auto">
            <div className="grid grid-cols-6 gap-2.5">
              {questions.map((q, index) => {
                const isCurrent = index === currentIndex
                const isComplete = isQuestionAnswered(q.id)
                
                return (
                  <button
                    key={q.id}
                    onClick={() => jumpToQuestion(index)}
                    className={`relative aspect-square rounded-xl flex flex-col items-center justify-center transition-all duration-200 active:scale-90 ${
                      isCurrent
                        ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105'
                        : isComplete
                          ? 'bg-green-500 text-white'
                          : `bg-gray-100 text-gray-600 border-2 ${typeColors[q.type]} hover:bg-gray-200`
                    }`}
                  >
                    <span className={`font-semibold ${isCurrent ? 'text-base' : 'text-sm'}`}>
                      {index + 1}
                    </span>
                    {/* 题型小标识 */}
                    <span className={`text-[8px] mt-0.5 ${isCurrent || isComplete ? 'text-white/80' : 'text-gray-400'}`}>
                      {q.type === 'single' ? '单' : q.type === 'multiple' ? '多' : '判'}
                    </span>
                    {/* 完成标记 */}
                    {isComplete && !isCurrent && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center shadow">
                        <svg className="w-3 h-3 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                        </svg>
                      </div>
                    )}
                  </button>
                )
              })}
            </div>
          </div>

          {/* 底部按钮 */}
          <div className="px-5 pb-5 safe-area-bottom">
            {getCompletedCount() === questions.length ? (
              <button
                onClick={() => {
                  setShowAnswerCard(false)
                  onComplete(answers)
                }}
                className="w-full py-3.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white font-medium rounded-full shadow-lg active:scale-95 transition-transform"
              >
                提交并查看结果
              </button>
            ) : (
              <div className="text-center text-sm text-gray-500">
                还有 {questions.length - getCompletedCount()} 题未完成
              </div>
            )}
          </div>
        </div>
      </>
    )
  }

  // 渲染题目类型标签
  const renderQuestionTypeTag = () => {
    const typeConfig = {
      single: { text: '单选题', color: 'bg-blue-100 text-blue-600', hint: '选择后自动下一题' },
      multiple: { text: '多选题', color: 'bg-purple-100 text-purple-600', hint: '选完点击确认' },
      boolean: { text: '判断题', color: 'bg-green-100 text-green-600', hint: '选择后自动下一题' }
    }
    const config = typeConfig[currentQuestion.type]
    return (
      <div className="flex items-center gap-2">
        <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
          {config.text}
        </span>
        <span className="text-xs text-gray-400">
          {config.hint}
        </span>
      </div>
    )
  }

  // 渲染单选题选项
  const renderSingleOptions = () => {
    const q = currentQuestion as SingleChoiceQuestion
    return (
      <div className="space-y-3">
        {q.options.map((option, index) => (
          <button
            key={index}
            onClick={() => handleSelectSingle(index)}
            disabled={isTransitioning}
            className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
              selectedSingle === index
                ? 'border-purple-500 bg-purple-50 shadow-md scale-[1.02]'
                : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
            } ${isTransitioning ? 'pointer-events-none' : ''}`}
          >
            <div className="flex items-start gap-3">
              <div className={`flex-shrink-0 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all ${
                selectedSingle === index
                  ? 'border-purple-500 bg-purple-500'
                  : 'border-gray-300'
              }`}>
                {selectedSingle === index && (
                  <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                )}
              </div>
              <span className={`text-base ${selectedSingle === index ? 'text-purple-700 font-medium' : 'text-gray-700'}`}>
                {option.text}
              </span>
            </div>
          </button>
        ))}
      </div>
    )
  }

  // 渲染多选题选项
  const renderMultipleOptions = () => {
    const q = currentQuestion as MultipleChoiceQuestion
    const maxSelect = q.maxSelect || q.options.length
    const minSelect = q.minSelect || 1
    const isMaxReached = selectedMultiple.length >= maxSelect
    const canConfirm = selectedMultiple.length >= minSelect

    return (
      <div className="space-y-3">
        {/* 提示信息 */}
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-500">
            {q.hint || `请选择 ${minSelect}-${maxSelect} 个选项`}
          </span>
          <span className={`font-medium ${selectedMultiple.length >= minSelect ? 'text-green-600' : 'text-orange-500'}`}>
            已选 {selectedMultiple.length} 项
          </span>
        </div>
        
        {q.options.map((option, index) => {
          const isSelected = selectedMultiple.includes(index)
          const isDisabled = !isSelected && isMaxReached
          
          return (
            <button
              key={index}
              onClick={() => handleSelectMultiple(index)}
              disabled={isDisabled || isTransitioning}
              className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 ${
                isSelected
                  ? 'border-purple-500 bg-purple-50 shadow-md'
                  : isDisabled
                    ? 'border-gray-100 bg-gray-50 cursor-not-allowed opacity-50'
                    : 'border-gray-200 bg-white hover:border-purple-300 hover:bg-purple-50/50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`flex-shrink-0 w-6 h-6 rounded-md border-2 flex items-center justify-center transition-all ${
                  isSelected
                    ? 'border-purple-500 bg-purple-500'
                    : 'border-gray-300'
                }`}>
                  {isSelected && (
                    <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  )}
                </div>
                <span className={`text-base ${isSelected ? 'text-purple-700 font-medium' : 'text-gray-700'}`}>
                  {option.text}
                </span>
              </div>
            </button>
          )
        })}

        {/* 多选确认按钮 */}
        {selectedMultiple.length > 0 && (
          <button
            onClick={handleConfirmMultiple}
            disabled={!canConfirm || isTransitioning}
            className={`w-full mt-4 py-3 px-6 rounded-full font-medium transition-all ${
              canConfirm
                ? 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl active:scale-95'
                : 'bg-gray-200 text-gray-400 cursor-not-allowed'
            }`}
          >
            {canConfirm ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                确认选择
              </span>
            ) : (
              `还需选择 ${minSelect - selectedMultiple.length} 项`
            )}
          </button>
        )}
      </div>
    )
  }

  // 渲染判断题选项
  const renderBooleanOptions = () => {
    const q = currentQuestion as BooleanQuestion
    const trueText = q.trueText || '是'
    const falseText = q.falseText || '否'

    return (
      <div className="grid grid-cols-2 gap-4 mt-4">
        <button
          onClick={() => handleSelectBoolean(true)}
          disabled={isTransitioning}
          className={`p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
            selectedBoolean === true
              ? 'border-green-500 bg-green-50 shadow-md scale-[1.02]'
              : 'border-gray-200 bg-white hover:border-green-300 hover:bg-green-50/50'
          } ${isTransitioning ? 'pointer-events-none' : ''}`}
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            selectedBoolean === true
              ? 'bg-green-500'
              : 'bg-gray-200'
          }`}>
            <svg className={`w-6 h-6 ${selectedBoolean === true ? 'text-white' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 13l4 4L19 7" />
            </svg>
          </div>
          <span className={`text-lg font-medium ${selectedBoolean === true ? 'text-green-700' : 'text-gray-700'}`}>
            {trueText}
          </span>
        </button>

        <button
          onClick={() => handleSelectBoolean(false)}
          disabled={isTransitioning}
          className={`p-6 rounded-2xl border-2 transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
            selectedBoolean === false
              ? 'border-red-500 bg-red-50 shadow-md scale-[1.02]'
              : 'border-gray-200 bg-white hover:border-red-300 hover:bg-red-50/50'
          } ${isTransitioning ? 'pointer-events-none' : ''}`}
        >
          <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
            selectedBoolean === false
              ? 'bg-red-500'
              : 'bg-gray-200'
          }`}>
            <svg className={`w-6 h-6 ${selectedBoolean === false ? 'text-white' : 'text-gray-500'}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </div>
          <span className={`text-lg font-medium ${selectedBoolean === false ? 'text-red-700' : 'text-gray-700'}`}>
            {falseText}
          </span>
        </button>
      </div>
    )
  }

  // 根据题型渲染选项
  const renderOptions = () => {
    switch (currentQuestion.type) {
      case 'single':
        return renderSingleOptions()
      case 'multiple':
        return renderMultipleOptions()
      case 'boolean':
        return renderBooleanOptions()
      default:
        return null
    }
  }

  // 检查当前题是否有已保存的答案
  const hasCurrentAnswer = answers.some(a => a.questionId === currentQuestion.id)

  return (
    <div className="min-h-screen flex flex-col bg-gray-50">
      {/* Progress Header */}
      <header className="sticky top-0 bg-white/90 backdrop-blur-lg z-10 shadow-sm">
        <div className="px-4 py-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-gray-600">
              问题 {currentIndex + 1} / {questions.length}
            </span>
            <div className="flex items-center gap-3">
              <span className="text-sm text-gray-500">
                {Math.round(progress)}% 完成
              </span>
              {/* 答题卡按钮 */}
              <button
                onClick={() => setShowAnswerCard(true)}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-xs font-medium rounded-full shadow hover:shadow-md active:scale-95 transition-all"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
                </svg>
                答题卡
                {getCompletedCount() > 0 && (
                  <span className="bg-white/30 px-1.5 py-0.5 rounded-full text-[10px]">
                    {getCompletedCount()}/{questions.length}
                  </span>
                )}
              </button>
            </div>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 h-2 rounded-full transition-all duration-500 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </header>

      {/* Auto Next Hint */}
      {showAutoNextHint && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-20 bg-black/70 text-white px-4 py-2 rounded-full text-sm flex items-center gap-2 animate-pulse">
          <svg className="w-4 h-4 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          正在跳转...
        </div>
      )}

      {/* 最后一题完成提示 */}
      {showLastQuestionHint && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 z-20 bg-gradient-to-r from-green-500 to-emerald-500 text-white px-5 py-3 rounded-2xl text-sm flex items-center gap-2 shadow-lg animate-bounce">
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span>已完成最后一题！点击下方按钮提交</span>
        </div>
      )}

      {/* Question Content */}
      <main className="flex-1 flex flex-col px-4 py-6">
        <div className={`transition-all duration-300 ${isTransitioning ? 'opacity-0 translate-x-4' : 'opacity-100 translate-x-0'}`}>
          {/* Question */}
          <div className="mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 text-white font-bold text-sm">
                {currentIndex + 1}
              </div>
              {renderQuestionTypeTag()}
            </div>
            <h2 className="text-xl font-semibold text-gray-800 leading-relaxed">
              {currentQuestion.question}
            </h2>
          </div>

          {/* Options */}
          {renderOptions()}

          {/* 修改答案提示 */}
          {hasCurrentAnswer && currentQuestion.type !== 'multiple' && (
            <div className="mt-4 text-center text-sm text-gray-500">
              <span className="inline-flex items-center gap-1">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                重新选择即可修改答案
              </span>
            </div>
          )}
        </div>
      </main>

      {/* Navigation Footer */}
      <footer className="sticky bottom-0 bg-white/90 backdrop-blur-lg border-t border-gray-100 px-4 py-4 safe-area-bottom">
        <div className="flex gap-3">
          <button
            onClick={handlePrevious}
            disabled={currentIndex === 0 || isTransitioning}
            className={`flex-1 py-3 px-6 rounded-full font-medium transition-all flex items-center justify-center gap-2 ${
              currentIndex === 0 || isTransitioning
                ? 'bg-gray-100 text-gray-400 cursor-not-allowed'
                : 'bg-gray-200 text-gray-700 hover:bg-gray-300 active:scale-95'
            }`}
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            上一题
          </button>
          
          {/* 最后一题：显示提交按钮 */}
          {currentIndex === questions.length - 1 ? (
            <button
              onClick={() => {
                // 如果当前题目已作答，直接提交
                if (isAnswered()) {
                  // 保存当前答案后提交
                  const newAnswer: Answer = {
                    questionId: currentQuestion.id,
                    type: currentQuestion.type,
                    score: calculateScore()
                  }
                  if (currentQuestion.type === 'single') {
                    newAnswer.selectedIndex = selectedSingle!
                  } else if (currentQuestion.type === 'multiple') {
                    newAnswer.selectedIndices = [...selectedMultiple]
                  } else if (currentQuestion.type === 'boolean') {
                    newAnswer.booleanValue = selectedBoolean!
                  }
                  
                  const existingIndex = answers.findIndex(a => a.questionId === currentQuestion.id)
                  let finalAnswers: Answer[]
                  if (existingIndex >= 0) {
                    finalAnswers = [...answers]
                    finalAnswers[existingIndex] = newAnswer
                  } else {
                    finalAnswers = [...answers, newAnswer]
                  }
                  onComplete(finalAnswers)
                }
              }}
              disabled={!isAnswered() || isTransitioning}
              className={`flex-1 py-3 px-6 rounded-full font-medium transition-all flex items-center justify-center gap-2 ${
                !isAnswered() || isTransitioning
                  ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-green-500 to-emerald-500 text-white shadow-lg hover:shadow-xl active:scale-95'
              }`}
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              提交答卷
            </button>
          ) : (
            /* 多选题：显示确认/下一题按钮 */
            currentQuestion.type === 'multiple' && (
              <button
                onClick={handleNext}
                disabled={selectedMultiple.length === 0}
                className={`flex-1 py-3 px-6 rounded-full font-medium transition-all flex items-center justify-center gap-2 ${
                  selectedMultiple.length === 0
                    ? 'bg-gray-200 text-gray-400 cursor-not-allowed'
                    : 'bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg hover:shadow-xl active:scale-95'
                }`}
              >
                下一题
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </button>
            )
          )}
        </div>
        
        {/* 底部提示 */}
        <div className="mt-3 text-center text-xs text-gray-400">
          {currentIndex === questions.length - 1 
            ? '这是最后一题，完成后请点击「提交答卷」'
            : currentQuestion.type === 'single' || currentQuestion.type === 'boolean' 
              ? '选择答案后将自动进入下一题'
              : '多选题需要点击确认后进入下一题'}
        </div>
      </footer>

      {/* 答题卡弹窗 */}
      {renderAnswerCard()}
    </div>
  )
}
