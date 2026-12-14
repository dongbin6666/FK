// 玩法 B「辨纹识神」：8 组神徽分层识别数据
export type Elem = { id: string; label: string; correct: boolean; hint?: string }
export type Layer = { key: '冠' | '眼' | '獠牙'; prompt: string; options: Elem[] }

export const ornamentLayers: Layer[] = [
  {
    key: '冠',
    prompt: '神人头顶的冠饰是什么样？',
    options: [
      { id: 'feather', label: '高耸的羽冠', correct: true },
      { id: 'bald', label: '光头无冠', correct: false, hint: '神徽里的神人通常头戴高冠，不是光头。' },
    ],
  },
  {
    key: '眼',
    prompt: '神兽的眼睛是什么形状？',
    options: [
      { id: 'round', label: '突出的圆眼', correct: true },
      { id: 'closed', label: '细长闭目', correct: false, hint: '神兽的眼睛是突出的圆眼，很有神。' },
    ],
  },
  {
    key: '獠牙',
    prompt: '神兽的口部有什么特征？',
    options: [
      { id: 'fang', label: '外露的獠牙', correct: true },
      { id: 'smile', label: '抿嘴微笑', correct: false, hint: '神兽口中獠牙外露，显出威严。' },
    ],
  },
]

export const zoneNote: Record<number, string> = {
  1: '北面·上节：神人戴羽冠、双手扶兽首。',
  2: '北面·下节：与上节呼应，线条更简省。',
  3: '东面·上节：转角两侧各见半张神徽。',
  4: '东面·下节：兽面圆眼突出。',
  5: '南面·上节：神人冠饰高耸。',
  6: '南面·下节：獠牙与鼻梁以细线表现。',
  7: '西面·上节：与其它三角对称。',
  8: '西面·下节：纹样随器表弧度转折。',
}

export function isZoneSolved(picked: Record<string, string>): boolean {
  return ornamentLayers.every((l) => {
    const chosen = picked[l.key]
    const opt = l.options.find((o) => o.id === chosen)
    return !!opt && opt.correct
  })
}