// 良渚玉璧 · 教学复原数据（非精确测绘）
export type Zone = {
  id: number
  name: string
}

export const vessel = {
  widthCm: 22.4, // 直径
  heightCm: 0.9, // 厚
  boreCm: 5.2, // 孔径
  museum: '克利夫兰艺术博物馆',
  relic: '良渚文化玉璧（1917.974）',
  note: '教学复原 · 非精确测绘',
}

export const zones: Zone[] = [
  { id: 1, name: '正面 · 好肉' },
  { id: 2, name: '外缘' },
  { id: 3, name: '内孔 · 孔沿' },
  { id: 4, name: '背面 · 好肉' },
  { id: 5, name: '侧面 · 厚缘' },
  { id: 6, name: '正中穿孔' },
  { id: 7, name: '光润包浆' },
  { id: 8, name: '沁色绺裂' },
]

export type Step = { id: number; name: string; points: string[] }

export const steps: Step[] = [
  { id: 1, name: '选料', points: ['挑选质地细腻的透闪石软玉', '避开明显绺裂'] },
  { id: 2, name: '切割成圆', points: ['以线切割/砣具切出圆形轮廓', '控制厚薄均匀'] },
  { id: 3, name: '管钻中孔', points: ['竹管蘸解玉砂对钻中孔', '孔壁要直、不崩口'] },
  { id: 4, name: '打磨抛光', points: ['由粗到细逐级加水研磨', '使器表温润有光'] },
]

export const source = {
  title: '良渚玉璧 · 好肉与中孔',
  museum: '克利夫兰艺术博物馆 · 良渚文化',
  scale: `直径约 ${vessel.widthCm}cm、厚约 ${vessel.heightCm}cm、孔径约 ${vessel.boreCm}cm`,
  note: '器形与比例据公开资料整理，尺度与细节为教学复原，非精确测绘。',
  url: 'https://www.clevelandart.org/art/1917.974',
}