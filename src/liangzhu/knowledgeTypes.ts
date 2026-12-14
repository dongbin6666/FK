// 知识模块类型（与组件 Knowledge.tsx 区分大小写，避免同名冲突）
export type KnowledgeCard = {
  id: string
  title: string
  theme: string
  body: string
  sourceRef: string
  image?: string
}

export type QuizOption = { id: string; label: string }

export type QuizItem = {
  id: string
  q: string
  type: 'single' | 'pair'
  options: QuizOption[]
  correct: string
  explain: string
  topic: string
}

export type KnowledgeData = { cards: KnowledgeCard[]; quiz: QuizItem[] }

export function validateKnowledge(d: unknown): d is KnowledgeData {
  if (!d || typeof d !== 'object') return false
  const o = d as Record<string, unknown>
  const cards = o.cards
  const quiz = o.quiz
  if (!Array.isArray(cards) || cards.length < 1) return false
  if (!Array.isArray(quiz) || quiz.length < 1) return false
  for (const c of cards as Record<string, unknown>[]) {
    if (typeof c.id !== 'string' || typeof c.title !== 'string' || typeof c.body !== 'string') return false
  }
  for (const q of quiz as Record<string, unknown>[]) {
    if (typeof q.id !== 'string' || typeof q.q !== 'string' || typeof q.correct !== 'string') return false
    if (!Array.isArray(q.options)) return false
  }
  return true
}