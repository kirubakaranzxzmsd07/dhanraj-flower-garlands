import * as THREE from 'three'
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js'

// Every flower is made from simple shapes, so the site needs no 3D files.

const UP = new THREE.Vector3(0, 1, 0)

// Gives every vertex a shade (0-1) or an [r, g, b] colour
function paint(geo, fn) {
  const pos = geo.attributes.position
  const colors = []
  for (let i = 0; i < pos.count; i++) {
    const c = fn(pos.getX(i), pos.getY(i), pos.getZ(i))
    colors.push(...(Array.isArray(c) ? c : [c, c, c]))
  }
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  return geo
}

// Puts a petal so its face points along `dir`
function orient(geo, dir) {
  const up = Math.abs(dir.y) > 0.98 ? new THREE.Vector3(1, 0, 0) : UP
  geo.applyMatrix4(new THREE.Matrix4().lookAt(dir, new THREE.Vector3(), up))
}

function marigold() {
  const petals = []
  for (let i = 0; i < 110; i++) {
    const y = 1 - (i / 110) * 1.85
    const r = Math.sqrt(1 - y * y)
    const dir = new THREE.Vector3(Math.cos(i * 2.4) * r, y, Math.sin(i * 2.4) * r)

    const g = new THREE.PlaneGeometry(0.36, 0.3, 3, 2)
    const p = g.attributes.position
    for (let j = 0; j < p.count; j++) {
      const x = p.getX(j)
      // cupped petal with a frilly top edge
      p.setZ(j, -x * x * 1.6 + (p.getY(j) > 0 ? Math.sin(x * 40 + i) * 0.045 : 0))
    }
    g.translate(0, 0.15, 0)
    g.rotateX(1.3)
    g.rotateZ(i * 1.7) // turn each petal a different way
    orient(g, dir)
    g.translate(dir.x * 0.5, dir.y * 0.5, dir.z * 0.5)
    petals.push(g)
  }
  const f = (x, y, z) => Math.min(1, Math.hypot(x, y, z) / 0.75)
  return paint(mergeGeometries(petals), (x, y, z) => [0.5 + 0.5 * f(x, y, z), 0.25 + 0.75 * f(x, y, z), 0.2 + 0.8 * f(x, y, z)])
}

function rose() {
  const petals = []
  for (let i = 0; i < 11; i++) {
    const t = i / 10 // 0 = centre of the rose, 1 = outside
    const w = 0.26 + t * 0.34
    const h = 0.36 + t * 0.14
    const g = new THREE.PlaneGeometry(w, h, 4, 3)
    const p = g.attributes.position
    for (let j = 0; j < p.count; j++) {
      const x = p.getX(j)
      const v = p.getY(j) / h + 0.5 // 0 at the base, 1 at the tip
      p.setXYZ(j, x * (0.55 + 0.45 * Math.sin(v * 2.4)), v * h, -x * x * (3 - t * 1.5) + t * 0.12 * v * v)
    }
    g.rotateX(0.15 + t * 0.95) // outer petals open wider
    g.translate(0, -t * 0.12, 0.04 + t * 0.12)
    g.rotateY(i * 2.4)
    petals.push(g)
  }
  return paint(mergeGeometries(petals), (x, y) => 0.45 + 0.55 * Math.min(1, Math.max(0, (y + 0.1) / 0.45)))
}

function jasmine() {
  const shape = [[0, 0], [0.05, 0.03], [0.09, 0.12], [0.1, 0.24], [0.085, 0.36], [0.05, 0.46], [0.012, 0.53], [0, 0.54]]
  const g = new THREE.LatheGeometry(shape.map(([x, y]) => new THREE.Vector2(x, y)), 8)
  return paint(g, (x, y) => (y < 0.07 ? [0.55, 0.68, 0.35] : [1, 1, 0.97]))
}

function leaf() {
  const g = new THREE.PlaneGeometry(0.24, 0.6, 4, 6)
  const p = g.attributes.position
  for (let j = 0; j < p.count; j++) {
    const v = p.getY(j) / 0.6 + 0.5
    const x = p.getX(j) * Math.pow(Math.max(0, Math.sin(v * Math.PI)), 0.7)
    p.setXYZ(j, x, v * 0.6, Math.abs(x) * 0.7 - v * v * 0.12) // folded along the middle
  }
  return paint(g, (x) => 0.75 - Math.abs(x) * 1.5)
}

// How each flower sits on the thread
const KINDS = {
  rose: { make: rose, per: 6, ring: 0.12, size: 0.17, gap: 0.1, lean: 0.2 },
  marigold: { make: marigold, per: 5, ring: 0.1, size: 0.16, gap: 0.11, lean: 0 },
  jasmine: { make: jasmine, per: 12, ring: 0.07, size: 0.22, gap: 0.028, lean: 0.45 },
  leaf: { make: leaf, per: 5, ring: 0.06, size: 0.55, gap: 0.08, lean: 1 },
  tulsi: { make: leaf, per: 12, ring: 0.06, size: 0.34, gap: 0.028, lean: 0.45 },
}

const geometries = {}
const petalMaterial = new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.62, side: THREE.DoubleSide })
const goldMaterial = new THREE.MeshStandardMaterial({ color: '#d9a64a', metalness: 1, roughness: 0.32 })

// The garland's path: starts at the top, goes down the right side and back up the left
const SHAPE = [
  [0, 2.05, -0.3], [0.55, 1.92, -0.28], [0.82, 1.45, -0.2], [0.82, 0.65, -0.05], [0.66, -0.25, 0.08],
  [0.36, -1.02, 0.16], [0, -1.42, 0.2], [-0.36, -1.02, 0.16], [-0.66, -0.25, 0.08], [-0.82, 0.65, -0.05],
  [-0.82, 1.45, -0.2], [-0.55, 1.92, -0.28],
]

function tassel() {
  const group = new THREE.Group()
  const cap = new THREE.LatheGeometry([[0, 0], [0.07, -0.02], [0.09, -0.1], [0.05, -0.16], [0, -0.17]].map(([x, y]) => new THREE.Vector2(x, y)), 16)
  const threads = []
  for (let i = 0; i < 16; i++) {
    const a = (i / 16) * Math.PI * 2
    const t = new THREE.CylinderGeometry(0.008, 0.008, 0.42, 4)
    t.translate(Math.cos(a) * 0.04, -0.36, Math.sin(a) * 0.04)
    t.rotateZ(Math.cos(a) * 0.06)
    threads.push(t)
  }
  group.add(new THREE.Mesh(cap, goldMaterial), new THREE.Mesh(mergeGeometries(threads), goldMaterial))
  const bead = new THREE.Mesh(new THREE.SphereGeometry(0.06, 16, 12), goldMaterial)
  bead.position.y = 0.04
  group.add(bead)
  return group
}

// Seeded random, so the same garland looks the same every time
function random(seed) {
  let s = seed
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}

// pattern: [[kind, colour, rings], ...] repeated from the bottom up both sides
export function buildGarland(pattern) {
  const rnd = random(7)
  const curve = new THREE.CatmullRomCurve3(SHAPE.map((p) => new THREE.Vector3(...p)), true, 'centripetal')
  const half = curve.getLength() / 2
  const group = new THREE.Group()
  const lists = {}

  let s = 0.03
  let band = 0
  let left = pattern[0][2]
  let ring = 0
  while (s < half) {
    const [kind, color] = pattern[band]
    const k = KINDS[kind]
    for (const side of [1, -1]) {
      const u = (0.5 + (side * s) / (half * 2) + 1) % 1
      const point = curve.getPointAt(u)
      const tangent = curve.getTangentAt(u)
      const n = new THREE.Vector3().crossVectors(tangent, new THREE.Vector3(0, 0, 1)).normalize()
      const b = new THREE.Vector3().crossVectors(n, tangent)
      const down = tangent.clone().multiplyScalar(-side)

      for (let i = 0; i < k.per; i++) {
        const a = (i / k.per) * Math.PI * 2 + ring * 0.7
        const out = n.clone().multiplyScalar(Math.cos(a)).addScaledVector(b, Math.sin(a))
        const axis = out.clone().addScaledVector(down, k.lean).normalize()
        const quat = new THREE.Quaternion().setFromUnitVectors(UP, axis)
        quat.multiply(new THREE.Quaternion().setFromAxisAngle(UP, rnd() * 6.28))
        const tint = new THREE.Color(color).offsetHSL((rnd() - 0.5) * 0.02, 0, (rnd() - 0.5) * 0.08)
        ;(lists[kind] ??= []).push({
          pos: point.clone().addScaledVector(out, k.ring),
          quat,
          axis,
          size: k.size * (0.88 + rnd() * 0.24),
          tint,
          order: 1 - s / half, // top flowers come first
          from: out.clone().multiplyScalar(0.5).add(new THREE.Vector3((rnd() - 0.5) * 0.6, 0.6 + rnd() * 0.6, 0.6 + rnd() * 0.6)),
        })
      }
    }
    s += k.gap
    ring++
    if (--left === 0) {
      band = (band + 1) % pattern.length
      left = pattern[band][2]
    }
  }

  const meshes = Object.entries(lists).map(([kind, list]) => {
    geometries[kind] ??= KINDS[kind].make()
    const mesh = new THREE.InstancedMesh(geometries[kind], petalMaterial, list.length)
    list.forEach((f, i) => mesh.setColorAt(i, f.tint))
    mesh.userData.list = list
    group.add(mesh)
    return mesh
  })

  const thread = new THREE.Mesh(new THREE.TubeGeometry(curve, 300, 0.012, 5, true), goldMaterial)
  group.add(thread)

  const bottom = curve.getPointAt(0.5)
  const drop = tassel()
  drop.position.copy(bottom).add(new THREE.Vector3(0, -0.12, 0))
  group.add(drop)

  const m = new THREE.Matrix4()
  const q = new THREE.Quaternion()
  const spin = new THREE.Quaternion()
  const pos = new THREE.Vector3()
  const scale = new THREE.Vector3()

  // 0 = only the thread, 1 = every flower tied on
  function setProgress(p) {
    for (const mesh of meshes) {
      mesh.userData.list.forEach((f, i) => {
        const start = f.order * 0.86
        const t = Math.min(1, Math.max(0, (p - start) / 0.14))
        const e = 1 - Math.pow(1 - t, 3)
        pos.copy(f.from).multiplyScalar(1 - e).add(f.pos)
        q.copy(spin.setFromAxisAngle(f.axis, (1 - e) * 3)).multiply(f.quat)
        m.compose(pos, q, scale.setScalar(f.size * e + 0.0001))
        mesh.setMatrixAt(i, m)
      })
      mesh.instanceMatrix.needsUpdate = true
    }
    const t = Math.min(1, Math.max(0, (p - 0.9) / 0.1))
    drop.scale.setScalar(t + 0.0001)
    drop.position.y = bottom.y - 0.12 + (1 - t) * 0.4
  }

  // Gentle sway while nobody touches it
  function update(time) {
    drop.rotation.z = Math.sin(time * 1.4) * 0.1
    drop.rotation.x = Math.sin(time * 1.1) * 0.06
  }

  function dispose() {
    meshes.forEach((mesh) => mesh.dispose())
    thread.geometry.dispose()
    drop.traverse((part) => part.geometry?.dispose())
  }

  setProgress(1)
  return { group, thread, setProgress, update, dispose }
}

// Petals drifting down behind the garland
export function fallingPetals(count = 70) {
  const sprite = document.createElement('canvas')
  sprite.width = sprite.height = 64
  const ctx = sprite.getContext('2d')
  ctx.fillStyle = '#fff'
  ctx.ellipse(32, 32, 13, 27, 0.6, 0, Math.PI * 2)
  ctx.fill()

  const rnd = random(3)
  const colours = ['#f5a00f', '#c2183f', '#fffaf0', '#e8730c'].map((c) => new THREE.Color(c))
  const start = []
  const colors = []
  const speed = []
  for (let i = 0; i < count; i++) {
    start.push((rnd() - 0.5) * 7, (rnd() - 0.5) * 7, (rnd() - 0.5) * 3 - 1)
    colors.push(...colours[i % 4].toArray())
    speed.push(0.12 + rnd() * 0.22)
  }

  const geo = new THREE.BufferGeometry()
  geo.setAttribute('position', new THREE.Float32BufferAttribute(start, 3))
  geo.setAttribute('color', new THREE.Float32BufferAttribute(colors, 3))
  const material = new THREE.PointsMaterial({
    size: 0.11,
    map: new THREE.CanvasTexture(sprite),
    vertexColors: true,
    transparent: true,
    opacity: 0.75,
    depthWrite: false,
  })
  const points = new THREE.Points(geo, material)

  points.userData.update = (time) => {
    const p = geo.attributes.position
    for (let i = 0; i < count; i++) {
      const fall = (start[i * 3 + 1] + 3.5 - time * speed[i]) % 7
      p.setY(i, (fall + 7) % 7 - 3.5)
      p.setX(i, start[i * 3] + Math.sin(time * speed[i] * 3 + i) * 0.25)
    }
    p.needsUpdate = true
  }
  return points
}
