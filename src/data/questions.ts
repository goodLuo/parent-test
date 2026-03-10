export type QuestionType = 'single' | 'multiple' | 'boolean'

export interface Option {
  text: string
  score: number
}

export interface BaseQuestion {
  id: number
  question: string
  type: QuestionType
}

export interface SingleChoiceQuestion extends BaseQuestion {
  type: 'single'
  options: Option[]
}

export interface MultipleChoiceQuestion extends BaseQuestion {
  type: 'multiple'
  options: Option[]
  minSelect?: number
  maxSelect?: number
  hint?: string
}

export interface BooleanQuestion extends BaseQuestion {
  type: 'boolean'
  trueText?: string
  falseText?: string
  trueScore: number
  falseScore: number
}

export type Question = SingleChoiceQuestion | MultipleChoiceQuestion | BooleanQuestion

export const questions: Question[] = [
  // 单选题
  {
    id: 1,
    type: 'single',
    question: "当孩子犯错时，你通常会怎么做？",
    options: [
      { text: "先了解原因，再一起讨论如何改正", score: 4 },
      { text: "严厉批评，让孩子记住教训", score: 2 },
      { text: "直接惩罚，不需要解释", score: 1 },
      { text: "无所谓，孩子大了自然就懂了", score: 0 }
    ]
  },
  // 判断题
  {
    id: 2,
    type: 'boolean',
    question: "你认为「棍棒底下出孝子」这句话是对的吗？",
    trueText: "认同",
    falseText: "不认同",
    trueScore: 0,
    falseScore: 4
  },
  // 单选题
  {
    id: 3,
    type: 'single',
    question: "你认为孩子的情绪需要被重视吗？",
    options: [
      { text: "非常重要，会认真倾听孩子的感受", score: 4 },
      { text: "有时候会关注，但觉得小孩子情绪不稳定很正常", score: 2 },
      { text: "孩子哪有什么情绪，都是闹着玩的", score: 1 },
      { text: "关注情绪会让孩子变得娇气", score: 0 }
    ]
  },
  // 多选题
  {
    id: 4,
    type: 'multiple',
    question: "以下哪些行为你认为是「爱孩子」的表现？（多选）",
    hint: "请选择2-4个选项",
    minSelect: 2,
    maxSelect: 4,
    options: [
      { text: "尊重孩子的想法和感受", score: 3 },
      { text: "为孩子做所有决定，不让他走弯路", score: 0 },
      { text: "给孩子足够的自由和空间", score: 3 },
      { text: "严格管控孩子的一切行为", score: 0 },
      { text: "倾听孩子的心声", score: 3 },
      { text: "把孩子培养成自己理想中的样子", score: 0 }
    ]
  },
  // 单选题
  {
    id: 5,
    type: 'single',
    question: "关于孩子的兴趣爱好，你会怎么对待？",
    options: [
      { text: "支持孩子探索，即使和我期望的不同", score: 4 },
      { text: "在不影响学习的前提下可以发展", score: 3 },
      { text: "必须选择我认为有用的兴趣", score: 1 },
      { text: "兴趣爱好没用，专心学习就行", score: 0 }
    ]
  },
  // 判断题
  {
    id: 6,
    type: 'boolean',
    question: "孩子不听话时，打一顿就老实了，这种方法很有效。",
    trueText: "有道理",
    falseText: "不认同",
    trueScore: 0,
    falseScore: 4
  },
  // 单选题
  {
    id: 7,
    type: 'single',
    question: "当孩子说「我不想学习」时，你会怎么回应？",
    options: [
      { text: "了解原因，看是否遇到了困难或压力", score: 4 },
      { text: "告诉孩子学习是为了将来好", score: 2 },
      { text: "不想学也得学，这是你的任务", score: 1 },
      { text: "不学习以后去捡垃圾", score: 0 }
    ]
  },
  // 多选题
  {
    id: 8,
    type: 'multiple',
    question: "当孩子考试成绩不理想时，你可能会说哪些话？（多选）",
    hint: "请选择符合你实际情况的选项",
    minSelect: 1,
    maxSelect: 6,
    options: [
      { text: "没关系，我们一起找找原因", score: 4 },
      { text: "你看看隔壁小明，人家怎么就能考好", score: 0 },
      { text: "是不是最近太累了？需要调整一下吗", score: 3 },
      { text: "考这么点分，我的脸都被你丢尽了", score: 0 },
      { text: "这次没考好没关系，继续努力", score: 3 },
      { text: "养你有什么用，白花钱了", score: 0 }
    ]
  },
  // 判断题
  {
    id: 9,
    type: 'boolean',
    question: "父母翻看孩子的日记、手机是天经地义的事情。",
    trueText: "同意",
    falseText: "不同意",
    trueScore: 0,
    falseScore: 4
  },
  // 单选题
  {
    id: 10,
    type: 'single',
    question: "你会拿自己的孩子和别人家孩子比较吗？",
    options: [
      { text: "不会，每个孩子都有自己的特点", score: 4 },
      { text: "偶尔会，但会注意方式", score: 2 },
      { text: "经常比较，希望能激励孩子", score: 1 },
      { text: "必须比，不比怎么知道差距", score: 0 }
    ]
  },
  // 多选题
  {
    id: 11,
    type: 'multiple',
    question: "以下哪些话你曾经对孩子说过？（多选）",
    hint: "请如实选择",
    minSelect: 0,
    maxSelect: 6,
    options: [
      { text: "我相信你可以的", score: 3 },
      { text: "我为你付出了这么多，你怎么这么不懂事", score: 0 },
      { text: "你的想法很有意思，说来听听", score: 3 },
      { text: "你再这样我就不要你了", score: 0 },
      { text: "失败了没关系，我们再试试", score: 3 },
      { text: "你怎么这么笨，这都不会", score: 0 }
    ]
  },
  // 单选题
  {
    id: 12,
    type: 'single',
    question: "你认为孩子应该有自己的隐私空间吗？",
    options: [
      { text: "应该，这是尊重孩子的表现", score: 4 },
      { text: "可以有，但父母需要适当了解", score: 3 },
      { text: "在我家没有隐私一说", score: 1 },
      { text: "查看孩子的一切是父母的权利", score: 0 }
    ]
  },
  // 判断题
  {
    id: 13,
    type: 'boolean',
    question: "孩子是我生的，所以孩子的一切都应该听我的安排。",
    trueText: "是的",
    falseText: "不对",
    trueScore: 0,
    falseScore: 4
  },
  // 单选题
  {
    id: 14,
    type: 'single',
    question: "当你心情不好时，会向孩子发脾气吗？",
    options: [
      { text: "会控制情绪，不把负面情绪转嫁给孩子", score: 4 },
      { text: "偶尔会，但事后会道歉", score: 3 },
      { text: "经常会，小孩子应该理解大人", score: 1 },
      { text: "孩子就是出气筒，谁让他是我生的", score: 0 }
    ]
  },
  // 多选题
  {
    id: 15,
    type: 'multiple',
    question: "你认为以下哪些是合格父母应该具备的品质？（多选）",
    hint: "请选择3个以上选项",
    minSelect: 3,
    maxSelect: 6,
    options: [
      { text: "情绪稳定，不随意发脾气", score: 2 },
      { text: "懂得倾听和理解孩子", score: 2 },
      { text: "能够承认错误并道歉", score: 2 },
      { text: "给孩子树立良好的榜样", score: 2 },
      { text: "尊重孩子的独立人格", score: 2 },
      { text: "陪伴孩子成长", score: 2 }
    ]
  },
  // 判断题
  {
    id: 16,
    type: 'boolean',
    question: "如果孩子不按我说的做，就是不孝顺。",
    trueText: "对",
    falseText: "不对",
    trueScore: 0,
    falseScore: 4
  },
  // 单选题
  {
    id: 17,
    type: 'single',
    question: "你会和孩子说「我为你付出了这么多」吗？",
    options: [
      { text: "不会，养育孩子是我的选择和责任", score: 4 },
      { text: "很少说，但有时候会忍不住", score: 2 },
      { text: "会说，让孩子知道感恩", score: 1 },
      { text: "经常说，孩子必须知道父母的辛苦", score: 0 }
    ]
  },
  // 单选题
  {
    id: 18,
    type: 'single',
    question: "当孩子有不同意见时，你会怎么处理？",
    options: [
      { text: "认真听取，合理的会采纳", score: 4 },
      { text: "会听，但最终还是我说了算", score: 2 },
      { text: "小孩子懂什么，听大人的", score: 1 },
      { text: "敢顶嘴？翅膀硬了是吧", score: 0 }
    ]
  },
  // 判断题
  {
    id: 19,
    type: 'boolean',
    question: "我希望孩子实现我没能实现的梦想。",
    trueText: "是的",
    falseText: "不会",
    trueScore: 0,
    falseScore: 4
  },
  // 多选题
  {
    id: 20,
    type: 'multiple',
    question: "当孩子和你分享心事时，你通常会？（多选）",
    hint: "请选择符合你的做法",
    minSelect: 1,
    maxSelect: 4,
    options: [
      { text: "认真倾听，不打断", score: 3 },
      { text: "给出建议和解决方案", score: 2 },
      { text: "嫌烦，觉得小孩子有什么心事", score: 0 },
      { text: "表示理解和支持", score: 3 }
    ]
  },
  // 单选题
  {
    id: 21,
    type: 'single',
    question: "你会承认自己的错误并向孩子道歉吗？",
    options: [
      { text: "会，父母也会犯错，道歉是应该的", score: 4 },
      { text: "看情况，错得严重会道歉", score: 2 },
      { text: "很少，怕失去父母的威严", score: 1 },
      { text: "父母不需要向孩子道歉", score: 0 }
    ]
  },
  // 判断题
  {
    id: 22,
    type: 'boolean',
    question: "孩子哭的时候，告诉他「不许哭」是正确的做法。",
    trueText: "正确",
    falseText: "不正确",
    trueScore: 0,
    falseScore: 4
  },
  // 单选题
  {
    id: 23,
    type: 'single',
    question: "你觉得养育孩子最重要的是什么？",
    options: [
      { text: "给予爱、尊重和正确的引导", score: 4 },
      { text: "提供好的物质条件和教育资源", score: 2 },
      { text: "严格管教，让孩子听话", score: 1 },
      { text: "养大就行，其他的看孩子自己造化", score: 0 }
    ]
  },
  // 多选题
  {
    id: 24,
    type: 'multiple',
    question: "你认为下列哪些行为会伤害到孩子？（多选）",
    hint: "请选择你认为正确的选项",
    minSelect: 1,
    maxSelect: 6,
    options: [
      { text: "经常拿孩子和别人比较", score: 2 },
      { text: "在外人面前批评孩子", score: 2 },
      { text: "忽视孩子的情感需求", score: 2 },
      { text: "用「不要你了」来威胁", score: 2 },
      { text: "把自己的期望强加给孩子", score: 2 },
      { text: "在孩子面前吵架", score: 2 }
    ]
  },
  // 单选题
  {
    id: 25,
    type: 'single',
    question: "如果可以重新选择，你会选择成为父母吗？",
    options: [
      { text: "会，我珍惜和孩子在一起的每一刻", score: 4 },
      { text: "会，虽然辛苦但也有收获", score: 3 },
      { text: "不确定，有时候觉得很后悔", score: 1 },
      { text: "不会，孩子是负担", score: 0 }
    ]
  }
]

// 计算最大可能得分
export const getMaxScore = (): number => {
  return questions.reduce((total, q) => {
    if (q.type === 'single') {
      return total + Math.max(...q.options.map(o => o.score))
    } else if (q.type === 'multiple') {
      // 多选题：取所有正分选项的和
      const positiveScores = q.options.filter(o => o.score > 0).map(o => o.score)
      return total + positiveScores.reduce((sum, s) => sum + s, 0)
    } else if (q.type === 'boolean') {
      return total + Math.max(q.trueScore, q.falseScore)
    }
    return total
  }, 0)
}

export const getResultType = (totalScore: number): {
  type: string
  title: string
  emoji: string
  color: string
  description: string
  strengths: string[]
  improvements: string[]
  advice: string[]
  detailedAnalysis: string
} => {
  const maxScore = getMaxScore()
  const percentage = (totalScore / maxScore) * 100

  if (percentage >= 80) {
    return {
      type: 'excellent',
      title: '优秀型父母',
      emoji: '🌟',
      color: 'from-green-400 to-emerald-500',
      description: '你具备成为优秀父母的潜质！你懂得尊重孩子、倾听孩子，能够给予孩子足够的爱和空间。',
      strengths: [
        '善于倾听和理解孩子的感受',
        '尊重孩子的独立人格',
        '能够控制自己的情绪',
        '愿意和孩子平等沟通'
      ],
      improvements: [
        '继续保持开放的心态',
        '在繁忙时也不要忽略孩子的情感需求',
        '适时给予孩子更多独立成长的机会'
      ],
      advice: [
        '继续学习和成长，成为孩子最好的榜样',
        '保持与孩子的高质量陪伴时间',
        '在坚持原则的同时保持灵活性'
      ],
      detailedAnalysis: '根据你的答题情况，你展现出了成熟的教育理念和良好的情绪管理能力。你能够理解「爱」不仅仅是给予，更是尊重和理解。在亲子关系中，你倾向于建立平等、信任的互动模式，这对孩子的心理健康发展非常有益。建议你继续保持学习的心态，因为随着孩子的成长，每个阶段都会有新的挑战。同时，也要照顾好自己，只有父母状态好，才能给孩子更好的爱。'
    }
  } else if (percentage >= 60) {
    return {
      type: 'good',
      title: '成长型父母',
      emoji: '🌱',
      color: 'from-blue-400 to-cyan-500',
      description: '你有不错的基础，但仍有提升空间。你愿意为孩子好，只是方法上可能需要一些调整。',
      strengths: [
        '对孩子有基本的关爱',
        '愿意为孩子付出',
        '有一定的自我反思能力'
      ],
      improvements: [
        '需要更多地站在孩子的角度思考',
        '减少比较和说教',
        '学习更有效的沟通方式',
        '控制好自己的情绪表达'
      ],
      advice: [
        '多阅读一些亲子教育的书籍',
        '尝试每天和孩子进行一次深度对话',
        '在发脾气前先深呼吸，给自己冷静的时间',
        '记住：孩子需要的是理解，而不是控制'
      ],
      detailedAnalysis: '你的测试结果显示，你对孩子有爱，但在表达方式和教育方法上还有优化空间。你可能有时会不自觉地用「为你好」的名义做一些让孩子感到压力的事情。这很常见，因为我们很多人都是在传统教育环境中成长的。好消息是，意识到问题就是改变的开始。建议你多关注孩子的情感需求，而不仅仅是行为表现。当你想要批评或教导时，先问问自己：孩子现在需要什么？'
    }
  } else if (percentage >= 40) {
    return {
      type: 'warning',
      title: '反思型父母',
      emoji: '⚠️',
      color: 'from-yellow-400 to-orange-500',
      description: '你的一些观念和做法可能会对孩子造成心理负担。建议认真反思并做出改变。',
      strengths: [
        '愿意参加这个测试说明你有自我审视的意愿'
      ],
      improvements: [
        '需要重新理解「爱」的含义',
        '停止情感绑架和道德绑架',
        '学会尊重孩子作为独立个体',
        '改变「打骂教育」的方式',
        '不要把孩子当作实现自己愿望的工具'
      ],
      advice: [
        '认真阅读心理学和亲子教育相关书籍',
        '如有条件，建议参加亲子教育课程',
        '学会道歉，承认自己的错误',
        '给孩子足够的尊重和空间',
        '必要时寻求专业心理咨询帮助'
      ],
      detailedAnalysis: '你的测试结果显示，你在亲子教育方面存在一些需要重视的问题。你可能习惯了控制型的教育方式，或者容易把自己的情绪和期望强加给孩子。这些模式往往来自于我们自己的成长经历，但它们会对孩子造成长期的心理影响。孩子需要的是无条件的爱和接纳，而不是满足条件才能得到的爱。建议你认真思考：你想给孩子怎样的童年回忆？你希望孩子长大后如何看待你们的关系？'
    }
  } else {
    return {
      type: 'danger',
      title: '高风险型',
      emoji: '🚨',
      color: 'from-red-400 to-rose-500',
      description: '你的很多观念和做法可能会严重伤害孩子的身心健康。强烈建议寻求专业帮助。',
      strengths: [
        '完成这个测试是反思的第一步'
      ],
      improvements: [
        '需要彻底改变对待孩子的方式',
        '停止所有形式的身体和精神暴力',
        '学会将孩子视为独立的人',
        '处理好自己的情绪问题',
        '放下控制欲，学会真正的爱'
      ],
      advice: [
        '强烈建议寻求专业心理咨询',
        '停止任何形式的打骂和羞辱',
        '学习儿童心理发展知识',
        '反思自己的原生家庭问题',
        '如果感到难以改变，请寻求专业帮助'
      ],
      detailedAnalysis: '你的测试结果令人担忧。你的一些观念和行为模式可能会对孩子造成严重的心理创伤，包括自卑、焦虑、抑郁，甚至影响孩子一生的人际关系和自我认知。这不是危言耸听——大量心理学研究证实，童年期的负面经历会产生深远影响。也许你自己就是这样长大的，所以觉得「这很正常」。但正常不等于正确。我们这一代人有机会打破代际创伤的循环。强烈建议你寻求专业的心理咨询帮助，这不是软弱的表现，而是负责任的选择。为了孩子，也为了你自己。'
    }
  }
}
