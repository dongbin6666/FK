// 青花瓷盘 · 教学复原数据（非精确测绘）
export type Zone = { id: number; name: string }

export const vessel = {
  relic: '青花凤凰牡丹盘（克利夫兰艺术博物馆 1954.579）',
  period: '明晚期 约1550–1610',
  diameterCm: 28,
  museum: '克利夫兰艺术博物馆',
  note: '教学复原 · 非精确测绘',
}

export const zones: Zone[] = [
  { id: 1, name: '盘心' },
  { id: 2, name: '内壁' },
  { id: 3, name: '口沿' },
  { id: 4, name: '底足' },
]

export const zoneDesc: Record<number, string> = {
  1: '盘心：全盘视觉中心，多画主题纹样（花卉、禽鸟、人物）。',
  2: '内壁：盘心与口沿之间，常用缠枝、云纹等辅助纹包围主纹。',
  3: '口沿：盘口一圈，常画回纹、弦纹等细边饰，起收口作用。',
  4: '底足：圈足与底部，常素面，或书年号/堂名款。',
}

export const source = {
  title: '青花凤凰牡丹盘 · 釉下钴蓝',
  museum: '克利夫兰艺术博物馆',
  scale: `直径约 ${vessel.diameterCm}cm`,
  note: '器形与纹饰据公开资料整理；尺度与细节为教学复原，非精确测绘。',
  url: 'https://www.clevelandart.org/art/1954.579',
}