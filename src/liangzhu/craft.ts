// 玩法 A「磨制玉璧」：四工序数据与纯判定（错选只给现象化反馈，不直给答案）
export type CraftOption = { id: string; label: string; correct: boolean; wrong?: string }
export type CraftStep = {
  id: number
  name: string
  prompt: string
  options: CraftOption[]
  success: string
}

export const craftSteps: CraftStep[] = [
  {
    id: 1,
    name: '选料',
    prompt: '要做一件玉璧，先挑哪一种玉料？',
    options: [
      { id: 'nephrite', label: '质地细腻的透闪石软玉', correct: true },
      { id: 'sand', label: '结构疏松的砂岩石', correct: false, wrong: '砂岩石一磨就掉渣，做不出温润的玉质。' },
      { id: 'lime', label: '普通石灰岩', correct: false, wrong: '石灰岩不是玉，磨出来发干、没有油脂光泽。' },
    ],
    success: '选料得当：良渚玉器多用透闪石软玉，细腻易琢磨。',
  },
  {
    id: 2,
    name: '切割成圆',
    prompt: '怎样把玉料取成一块圆形玉璧粗坯？',
    options: [
      { id: 'score', label: '用线切割/砣具沿线切出圆盘', correct: true },
      { id: 'smash', label: '直接敲成圆形', correct: false, wrong: '猛敲会沿玉络崩裂，边缘缺一大块。' },
      { id: 'fire', label: '火烧后浇水激裂成圆', correct: false, wrong: '骤热骤冷让玉料内部布满暗裂，一磨就碎。' },
    ],
    success: '切割稳妥：沿线慢切出圆盘，厚薄均匀、边缘完整。',
  },
  {
    id: 3,
    name: '管钻中孔',
    prompt: '要在正中钻出穿孔，用哪种方式？',
    options: [
      { id: 'bowdrill', label: '竹管蘸解玉砂、上下对钻', correct: true },
      { id: 'metal', label: '金属钻头高速干钻', correct: false, wrong: '当时还没有金属砣具；干钻会让孔壁崩茬、局部过热。' },
      { id: 'nosand', label: '石锥不用砂硬钻', correct: false, wrong: '没有解玉砂，石锥打滑、孔壁毛糙，钻不穿。' },
    ],
    success: '管钻得当：竹管 + 解玉砂缓慢研磨，中孔平直、不崩口。',
  },
  {
    id: 4,
    name: '打磨抛光',
    prompt: '最后如何打磨这块玉璧？',
    options: [
      { id: 'graded', label: '由粗到细逐级加水慢磨', correct: true },
      { id: 'dryfast', label: '干磨快抛求亮', correct: false, wrong: '干磨发热，器表出细裂、失去温润包浆。' },
      { id: 'skip', label: '不打磨直接交付', correct: false, wrong: '不打磨则满是切割与钻孔痕，质感粗糙。' },
    ],
    success: '打磨完成：逐级研磨让玉璧温润有光，器成。',
  },
]

export function isComplete(done: boolean[]): boolean {
  return craftSteps.every((s, i) => done[i] === true) && done.filter(Boolean).length === craftSteps.length
}

export function initialState(): { stepIndex: number; done: boolean[] } {
  return { stepIndex: 0, done: craftSteps.map(() => false) }
}