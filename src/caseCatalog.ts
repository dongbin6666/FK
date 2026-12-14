import { createContext, useContext } from 'react'

export const caseCards = {
  h690: {
    site: '大辛庄', title: 'H690 灰坑调查', headline: '大辛庄灰坑', context: '大辛庄遗址 · H690',
    action: '查看探方概览', summary: '比对不同土层的陶片断口',
    cover: './cases/h690/photos/JD_00151.jpg', alt: 'H690 出土腹片 JD00076 的外壁原照',
    caption: 'Daxinzhuang-18K · JD00076 外壁',
  },
  majiayao: {
    site: '马家窑', title: '半山彩陶壶复原', headline: '半山彩陶壶', context: '马家窑文化 · 半山类型',
    action: '查看探方概览', summary: '拼合 8 块模拟陶片',
    cover: './cases/majiayao/cover.webp', alt: '带双环耳的半山彩陶壶，连续黑彩绕过器腹',
    caption: '大都会艺术博物馆藏 · 1992.165.9',
  },
  dazuizi: {
    site: '大连大嘴子', title: '大嘴子聚落调查', headline: '大嘴子聚落', context: '青铜时代 · 大连湾',
    action: '进入遗址全景', summary: '查勘 39 座房址的遗存',
    cover: './cases/dazuizi/cover.webp', alt: '大嘴子两个发掘区的房址、坑迹和石墙分布图',
    caption: '据《大嘴子》1987 年发掘分布图转绘',
  },
  nanhai: {
    site: '广东阳江', title: '南海Ⅰ号沉船调查', headline: '南海Ⅰ号沉船', context: '南宋商船 · 广东海上丝绸之路博物馆',
    action: '进入海底调查', summary: '在海床定位瓷片、采集泥样',
    cover: './cases/nanhai/cover.webp', alt: '南海Ⅰ号馆内发掘俯视照片，木隔板间仍有成组船货',
    caption: 'Wang 等，图 2（裁切）· CC\u00a0BY\u00a04.0',
  },
}
export type CaseId = keyof typeof caseCards
export const OpenCases = createContext<readonly CaseId[]>([])
export const caseLabels = ['第一探方', '第二探方', '第三探方', '第四探方']
export function useCaseLabel(id: CaseId) {
  return caseLabels[useContext(OpenCases).indexOf(id)]
}

export async function loadOpenCases(): Promise<CaseId[]> {
  const response = await fetch('./cases/index.json', { cache: 'no-cache' })
  if (!response.ok) throw Error('探方目录读取失败。')
  const list: unknown = await response.json()
  if (!Array.isArray(list)) throw Error('探方目录格式有误。')
  return [...new Set(list.filter((id): id is CaseId => typeof id === 'string' && Object.hasOwn(caseCards, id)))]
}
