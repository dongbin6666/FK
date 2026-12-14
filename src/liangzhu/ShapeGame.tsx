import { useState } from 'react'
import { zones } from './data'

// 玩法 B「形制观察」：逐个点开部位，边点边学；点开时同步联动左侧玉璧说明；全部认识即过关
export default function ShapeGame({ onZone }: { onZone?: (id: number) => void }) {
  const [seen, setSeen] = useState<number[]>([])
  const done = seen.length >= zones.length

  function pick(id: number) {
    if (seen.includes(id)) {
      onZone?.(id)
      return
    }
    setSeen((s) => [...s, id])
    onZone?.(id)
  }
  function reset() {
    setSeen([])
  }

  return (
    <section className="lz-shape" aria-label="形制观察玩法" data-testid="shape-game">
      <div className="lz-craft-head">
        <div>
          <span className="lz-kicker">玩法 B</span>
          <h2>形制观察</h2>
          <p className="lz-sub">逐个点开玉璧的每个部位：左侧玉璧的说明会同步显示，认识的部位会打勾。把 8 个部位都看过就过关。</p>
        </div>
        <span className="lz-shape-progress">已认识 {seen.length} / {zones.length}</span>
      </div>

      {done ? (
        <div className="lz-shape-done" data-testid="shape-done">
          <h3>完成 · 你认识了玉璧的各个部位</h3>
          <p>好肉、外缘、孔沿、背面、厚缘、穿孔、包浆、沁色——你都看过了。可以拖动上方三维玉璧对照观察。</p>
          <button className="lz-outline" onClick={reset}>重新观察</button>
        </div>
      ) : (
        <>
          <div className="lz-shape-zone-grid">
            {zones.map((z) => {
              const isSeen = seen.includes(z.id)
              return (
                <button
                  key={z.id}
                  className={'lz-shape-zone' + (isSeen ? ' seen' : '')}
                  onClick={() => pick(z.id)}
                >
                  {isSeen ? '✓ ' : ''}
                  {z.name}
                </button>
              )
            })}
          </div>
          <p className="lz-shape-hint">点任意部位即可查看说明并打勾；已认识 {seen.length} / {zones.length}。</p>
        </>
      )}
    </section>
  )
}