// 青花瓷盘：薄壁浅盘（盘心略凹、盘沿上翘），复用马家窑自研 WebGL 渲染器
import { type MeshCollection, type Vec3 } from '../majiayao/vessel'

const SEG = 96
const TH = 0.05 // 壁厚（薄壁，避免像碗）
// 剖面 [半径, 高度]：盘心略凹 → 盘沿上翘（浅而不平，深度约直径的 8%）
const PROFILE: [number, number][] = [
  [0.02, -0.03],
  [0.32, -0.035],
  [0.55, -0.018],
  [0.78, 0.02],
  [0.9, 0.07],
  [0.97, 0.115],
  [1.0, 0.14],
]

type V = number[]
const vtx = (px: number, py: number, pz: number, nx: number, ny: number, nz: number, u: number, v: number): V => [
  px, py, pz, nx, ny, nz, u, v, 0,
]

function segNormal(dr: number, dy: number, c: number, s: number): [number, number, number] {
  const nx = -c * dy
  const ny = dr
  const nz = -s * dy
  const len = Math.hypot(nx, ny, nz) || 1
  return [nx / len, ny / len, nz / len]
}

export function plateMesh(): MeshCollection {
  const v: number[] = []
  const tri = (a: V, b: V, c: V) => v.push(...a, ...b, ...c)
  const quad = (a: V, b: V, c: V, d: V) => {
    tri(a, b, c)
    tri(a, c, d)
  }

  // 正面（盘面）
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const [r0, y0] = PROFILE[i]
    const [r1, y1] = PROFILE[i + 1]
    const dr = r1 - r0
    const dy = y1 - y0
    for (let k = 0; k < SEG; k++) {
      const a0 = (k / SEG) * Math.PI * 2
      const a1 = ((k + 1) / SEG) * Math.PI * 2
      const c0 = Math.cos(a0), s0 = Math.sin(a0)
      const c1 = Math.cos(a1), s1 = Math.sin(a1)
      const n0 = segNormal(dr, dy, c0, s0)
      const n1 = segNormal(dr, dy, c1, s1)
      const x00 = r0 * c0, z00 = r0 * s0
      const x01 = r0 * c1, z01 = r0 * s1
      const x10 = r1 * c0, z10 = r1 * s0
      const x11 = r1 * c1, z11 = r1 * s1
      quad(
        vtx(x00, y0, z00, ...n0, 0.5 + 0.5 * x00, 0.5 + 0.5 * z00),
        vtx(x01, y0, z01, ...n1, 0.5 + 0.5 * x01, 0.5 + 0.5 * z01),
        vtx(x11, y1, z11, ...n1, 0.5 + 0.5 * x11, 0.5 + 0.5 * z11),
        vtx(x10, y1, z10, ...n0, 0.5 + 0.5 * x10, 0.5 + 0.5 * z10),
      )
    }
  }

  // 背面（薄壁：只比正面低 TH，法线朝下，UV 镜像）
  for (let i = 0; i < PROFILE.length - 1; i++) {
    const [r0, y0] = PROFILE[i]
    const [r1, y1] = PROFILE[i + 1]
    const dr = r1 - r0
    const dy = y1 - y0
    for (let k = 0; k < SEG; k++) {
      const a0 = (k / SEG) * Math.PI * 2
      const a1 = ((k + 1) / SEG) * Math.PI * 2
      const c0 = Math.cos(a0), s0 = Math.sin(a0)
      const c1 = Math.cos(a1), s1 = Math.sin(a1)
      const t0 = segNormal(dr, dy, c0, s0)
      const t1 = segNormal(dr, dy, c1, s1)
      const n0: [number, number, number] = [-t0[0], -t0[1], -t0[2]]
      const n1: [number, number, number] = [-t1[0], -t1[1], -t1[2]]
      const x00 = r0 * c0, z00 = r0 * s0
      const x01 = r0 * c1, z01 = r0 * s1
      const x10 = r1 * c0, z10 = r1 * s0
      const x11 = r1 * c1, z11 = r1 * s1
      quad(
        vtx(x01, y0 - TH, z01, ...n1, 0.5 - 0.5 * x01, 0.5 + 0.5 * z01),
        vtx(x00, y0 - TH, z00, ...n0, 0.5 - 0.5 * x00, 0.5 + 0.5 * z00),
        vtx(x10, y1 - TH, z10, ...n0, 0.5 - 0.5 * x10, 0.5 + 0.5 * z10),
        vtx(x11, y1 - TH, z11, ...n1, 0.5 - 0.5 * x11, 0.5 + 0.5 * z11),
      )
    }
  }

  // 盘沿外壁（顶沿 → 底沿，薄壁）
  {
    const [rTop, yTop] = PROFILE[PROFILE.length - 1]
    for (let k = 0; k < SEG; k++) {
      const a0 = (k / SEG) * Math.PI * 2
      const a1 = ((k + 1) / SEG) * Math.PI * 2
      const c0 = Math.cos(a0), s0 = Math.sin(a0)
      const c1 = Math.cos(a1), s1 = Math.sin(a1)
      const n0: [number, number, number] = [c0, 0, s0]
      const n1: [number, number, number] = [c1, 0, s1]
      quad(
        vtx(rTop * c0, yTop, rTop * s0, ...n0, 0.5 + 0.5 * rTop * c0, 0.5 + 0.5 * rTop * s0),
        vtx(rTop * c1, yTop, rTop * s1, ...n1, 0.5 + 0.5 * rTop * c1, 0.5 + 0.5 * rTop * s1),
        vtx(rTop * c1, yTop - TH, rTop * s1, ...n1, 0.5 + 0.5 * rTop * c1, 0.5 + 0.5 * rTop * s1),
        vtx(rTop * c0, yTop - TH, rTop * s0, ...n0, 0.5 + 0.5 * rTop * c0, 0.5 + 0.5 * rTop * s0),
      )
    }
  }

  const center: Vec3 = [0, 0, 0]
  return { meshes: [{ vertices: new Float32Array(v), center }], seams: [] }
}