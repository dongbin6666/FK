// 良渚玉琮 · 软件 3D 渲染（Canvas 2D 投影，无需 WebGL，天然可降级）
export type Pose = { yaw: number; pitch: number; zoom: number }

type V3 = { x: number; y: number; z: number }
type P2 = { x: number; y: number; z: number }

const HALF_W = 1 // 外方半宽
const HALF_H = 0.5 // 半高（矮方柱，宽略大于高）
const BORE_R = 0.34 // 内孔半径（相对半宽）

const STONE = '#d9cfae'
const STONE_TOP = '#cec19c'
const STONE_DARK = '#c3b48d'
const EDGE = '#6b5a3a'
const GOLD = '#e8b45a'
const GOLD_EDGE = '#8a5f14'
const INK = '#3a2f22'
const HOLE = '#2b2418'

function rotate(p: V3, yaw: number, pitch: number): V3 {
  const cy = Math.cos(yaw), sy = Math.sin(yaw)
  const x1 = p.x * cy + p.z * sy
  const z1 = -p.x * sy + p.z * cy
  const cp = Math.cos(pitch), sp = Math.sin(pitch)
  const y2 = p.y * cp - z1 * sp
  const z2 = p.y * sp + z1 * cp
  return { x: x1, y: y2, z: z2 }
}

function project(p: V3, cx: number, cy: number, scale: number): P2 {
  return { x: cx + p.x * scale, y: cy - p.y * scale, z: p.z }
}

function lerp(a: P2, b: P2, t: number): P2 {
  return { x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t, z: a.z + (b.z - a.z) * t }
}

function bilerp(q: P2[], u: number, v: number): P2 {
  const bottom = lerp(q[0], q[1], u)
  const top = lerp(q[3], q[2], u)
  return lerp(bottom, top, v)
}

const CORNERS: { x: number; z: number }[] = [
  { x: -HALF_W, z: -HALF_W }, // 0 A
  { x: HALF_W, z: -HALF_W }, // 1 B
  { x: HALF_W, z: HALF_W }, // 2 C
  { x: -HALF_W, z: HALF_W }, // 3 D
]
// 四面：北(A-B) 东(B-C) 南(C-D) 西(D-A)，与 data.zones 的 face 顺序一致
const FACE_CORNERS: [number, number][] = [
  [0, 1],
  [1, 2],
  [2, 3],
  [3, 0],
]
const FACE_NORMAL: V3[] = [
  { x: 0, y: 0, z: -1 },
  { x: 1, y: 0, z: 0 },
  { x: 0, y: 0, z: 1 },
  { x: -1, y: 0, z: 0 },
]

type Poly = { pts: P2[]; depth: number; kind: 'zone' | 'top'; zone?: number; normalZ?: number }

function buildPolys(pose: Pose, cx: number, cy: number, scale: number): Poly[] {
  const polys: Poly[] = []
  for (let f = 0; f < 4; f++) {
    const [a, b] = FACE_CORNERS[f]
    const ca = CORNERS[a], cb = CORNERS[b]
    const normal = rotate(FACE_NORMAL[f], pose.yaw, pose.pitch)
    for (let s = 0; s < 2; s++) {
      const yLo = s === 0 ? HALF_H * 0.02 : -HALF_H // s=0 上节? 用上高
      // 上节: y in [0, HALF_H]；下节: y in [-HALF_H, 0]
      const yTop = HALF_H
      const yBot = 0
      const lo = s === 0 ? yBot : -HALF_H
      const hi = s === 0 ? yTop : yBot
      void yLo
      const p00 = project(rotate({ x: ca.x, y: lo, z: ca.z }, pose.yaw, pose.pitch), cx, cy, scale)
      const p10 = project(rotate({ x: cb.x, y: lo, z: cb.z }, pose.yaw, pose.pitch), cx, cy, scale)
      const p11 = project(rotate({ x: cb.x, y: hi, z: cb.z }, pose.yaw, pose.pitch), cx, cy, scale)
      const p01 = project(rotate({ x: ca.x, y: hi, z: ca.z }, pose.yaw, pose.pitch), cx, cy, scale)
      const zone = f * 2 + (s === 0 ? 1 : 2)
      polys.push({
        pts: [p00, p10, p11, p01],
        depth: (p00.z + p10.z + p11.z + p01.z) / 4,
        kind: 'zone',
        zone,
        normalZ: normal.z,
      })
    }
  }
  // 顶面
  const topPts = [0, 1, 2, 3].map((i) =>
    project(rotate({ x: CORNERS[i].x, y: HALF_H, z: CORNERS[i].z }, pose.yaw, pose.pitch), cx, cy, scale),
  )
  const topNormal = rotate({ x: 0, y: 1, z: 0 }, pose.yaw, pose.pitch)
  polys.push({
    pts: topPts,
    depth: topPts.reduce((n, p) => n + p.z, 0) / 4,
    kind: 'top',
    normalZ: topNormal.z,
  })
  return polys.sort((m, n) => m.depth - n.depth) // 远→近
}

function paintZone(ctx: CanvasRenderingContext2D, poly: Poly, highlight: number | null) {
  const { pts, zone } = poly
  ctx.beginPath()
  ctx.moveTo(pts[0].x, pts[0].y)
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
  ctx.closePath()
  const active = highlight != null && highlight === zone
  ctx.fillStyle = active ? GOLD : STONE
  ctx.fill()
  ctx.lineWidth = active ? 2 : 1
  ctx.strokeStyle = active ? GOLD_EDGE : EDGE
  ctx.stroke()

  // 只在朝向相机的面上绘制神徽，避免透过背面显示
  if ((poly.normalZ ?? 0) <= 0.02) return
  const eye = Math.max(1.4, Math.hypot(pts[1].x - pts[0].x, pts[1].y - pts[0].y) * 0.05)
  ctx.fillStyle = INK
  for (const u of [0.36, 0.64]) {
    const c = bilerp(pts, u, 0.58)
    ctx.beginPath()
    ctx.arc(c.x, c.y, eye, 0, Math.PI * 2)
    ctx.fill()
  }
  // 冠 / 獠牙线
  ctx.strokeStyle = INK
  ctx.lineWidth = Math.max(1, eye * 0.5)
  const l1 = bilerp(pts, 0.24, 0.82), l2 = bilerp(pts, 0.76, 0.82)
  ctx.beginPath()
  ctx.moveTo(l1.x, l1.y)
  ctx.lineTo(l2.x, l2.y)
  ctx.stroke()
  const m1 = bilerp(pts, 0.4, 0.3), m2 = bilerp(pts, 0.6, 0.3)
  ctx.beginPath()
  ctx.moveTo(m1.x, m1.y)
  ctx.lineTo(m2.x, m2.y)
  ctx.stroke()
}

function paintTop(ctx: CanvasRenderingContext2D, poly: Poly, pose: Pose, cx: number, cy: number, scale: number) {
  const { pts } = poly
  ctx.beginPath()
  ctx.moveTo(pts[0].x, pts[0].y)
  for (let i = 1; i < pts.length; i++) ctx.lineTo(pts[i].x, pts[i].y)
  ctx.closePath()
  ctx.fillStyle = STONE_TOP
  ctx.fill()
  ctx.lineWidth = 1
  ctx.strokeStyle = EDGE
  ctx.stroke()

  // 内孔：在顶面画一圈投影后的圆
  ctx.beginPath()
  const N = 20
  for (let i = 0; i <= N; i++) {
    const t = (i / N) * Math.PI * 2
    const wp = rotate({ x: Math.cos(t) * BORE_R, y: HALF_H, z: Math.sin(t) * BORE_R }, pose.yaw, pose.pitch)
    const sp = project(wp, cx, cy, scale)
    if (i === 0) ctx.moveTo(sp.x, sp.y)
    else ctx.lineTo(sp.x, sp.y)
  }
  ctx.closePath()
  ctx.fillStyle = HOLE
  ctx.fill()
  ctx.lineWidth = 1
  ctx.strokeStyle = STONE_DARK
  ctx.stroke()
}

export function drawLiangzhu(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number,
  pose: Pose,
  highlight: number | null,
): void {
  ctx.clearRect(0, 0, width, height)
  const cx = width / 2
  const cy = height / 2 + height * 0.04
  const scale = Math.min(width, height) * 0.34 * pose.zoom
  const polys = buildPolys(pose, cx, cy, scale)
  for (const poly of polys) {
    if (poly.kind === 'top') paintTop(ctx, poly, pose, cx, cy, scale)
    else paintZone(ctx, poly, highlight)
  }
}