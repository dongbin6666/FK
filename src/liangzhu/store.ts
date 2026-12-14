// 良渚案例本地进度存储（玩法 A 工序进度；后续可扩展到 B/知识）
import { initialState, isComplete } from './craft'

const KEY = 'tanfang-liangzhu-craft-v1'

export type CraftState = { stepIndex: number; done: boolean[] }

export function loadCraft(): { stepIndex: number; done: boolean[]; completed: boolean } {
  try {
    const raw = localStorage.getItem(KEY)
    if (raw) {
      const d = JSON.parse(raw) as Partial<CraftState>
      if (d && Array.isArray(d.done) && typeof d.stepIndex === 'number') {
        return { stepIndex: d.stepIndex, done: d.done, completed: isComplete(d.done) }
      }
    }
  } catch {
    /* 忽略损坏数据 */
  }
  const s = initialState()
  return { ...s, completed: false }
}

export function saveCraft(stepIndex: number, done: boolean[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify({ stepIndex, done }))
  } catch {
    /* 存储不可用时静默降级 */
  }
}

export function resetCraft(): void {
  try {
    localStorage.removeItem(KEY)
  } catch {
    /* 忽略 */
  }
}