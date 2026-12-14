import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * ARCHIVED hero scene: rough "sketch" blocks ride a conveyor through a sage
 * gate and come out as finished blocks showing a website, store or dashboard.
 *
 * - Follows the site theme (:root[data-theme='dark']) and rebuilds on toggle.
 * - Pauses when off-screen or when the tab is hidden.
 * - With reduced motion it renders one still frame.
 */

type Theme = 'light' | 'dark'
type Kind = 'site' | 'store' | 'dash'

const PALETTE = {
  light: {
    belt: '#e5e3dc',
    tile: '#d0cec5',
    rail: '#b7bbb3',
    railMetal: 0.35,
    sketch: '#f5f3ed',
    sketchLine: '#858780',
    finished: '#17191b',
    screenBg: '#fbfaf6',
    screenInk: '#24272a',
    screenSoft: '#d5d5ce',
    accent: '#829b89',
    gateGlass: 0.42,
    post: '#858b84',
    hemiSky: '#ffffff',
    hemiGround: '#d8d6cf',
    hemi: 1.25,
    sun: 1.8,
    shadow: 0.18,
  },
  dark: {
    belt: '#1c1f21',
    tile: '#2c3034',
    rail: '#3a3e45',
    railMetal: 0.6,
    sketch: '#2b2f32',
    sketchLine: '#8a8d96',
    finished: '#0b0c0d',
    screenBg: '#191c1e',
    screenInk: '#f0f0f2',
    screenSoft: '#3a3f43',
    accent: '#a7bcae',
    gateGlass: 0.22,
    post: '#5b6068',
    hemiSky: '#c9d3dc',
    hemiGround: '#0d0e10',
    hemi: 0.9,
    sun: 1.8,
    shadow: 0.45,
  },
} as const

type Palette = (typeof PALETTE)[Theme]

const BLOCK = 1.5
const SPACING = 2.7
const BELT_LEN = SPACING * 10
const BELT_W = 2.5
const STEP_TIME = 4.0// part of each step spent moving
const KINDS: Kind[] = ['site', 'store', 'dash']

function currentTheme(): Theme {
  return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light'
}

/* ---------- canvas textures ---------- */

function makeCanvas(size = 512) {
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')!
  return { canvas, ctx, size }
}

function toTexture(canvas: HTMLCanvasElement, renderer: THREE.WebGLRenderer) {
  const tex = new THREE.CanvasTexture(canvas)
  tex.colorSpace = THREE.SRGBColorSpace
  tex.anisotropy = renderer.capabilities.getMaxAnisotropy()
  return tex
}

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath()
  ctx.roundRect(x, y, w, h, r)
}

/** Draws a page layout. `sketch` = dashed outline version, otherwise filled. */
function drawLayout(kind: Kind, p: Palette, sketch: boolean, renderer: THREE.WebGLRenderer) {
  const { canvas, ctx, size } = makeCanvas()
  const s = size / 100
  const ink: string = sketch ? p.sketchLine : p.screenInk
  const soft: string = sketch ? p.sketchLine : p.screenSoft

  ctx.fillStyle = sketch ? p.sketch : p.screenBg
  ctx.fillRect(0, 0, size, size)
  ctx.lineWidth = 1.6 * s * 0.5
  ctx.lineCap = 'round'
  if (sketch) ctx.setLineDash([3 * s, 2.2 * s])

  const box = (x: number, y: number, w: number, h: number, fill: string, r = 1.5) => {
    roundRect(ctx, x * s, y * s, w * s, h * s, r * s)
    if (sketch) {
      ctx.strokeStyle = ink
      ctx.stroke()
    } else {
      ctx.fillStyle = fill
      ctx.fill()
    }
  }
  const line = (x: number, y: number, w: number, fill: string = ink) => box(x, y, w, 2.2, fill, 1.1)

  // browser bar
  box(6, 6, 88, 8, soft)
  if (!sketch) {
    ;[10, 14, 18].forEach((x) => {
      ctx.fillStyle = p.screenBg
      ctx.beginPath()
      ctx.arc(x * s, 10 * s, 1.2 * s, 0, Math.PI * 2)
      ctx.fill()
    })
  }

  if (kind === 'site') {
    line(8, 22, 44)
    line(8, 28, 32)
    box(8, 35, 18, 6, p.accent, 3)
    box(56, 20, 36, 26, soft)
      ;[0, 1, 2].forEach((i) => {
        box(8 + i * 29, 54, 26, 20, soft)
        line(8 + i * 29, 78, 18, soft)
      })
    line(8, 88, 60, soft)
  }

  if (kind === 'store') {
    ;[0, 1, 2].forEach((col) =>
      [0, 1].forEach((row) => {
        const x = 8 + col * 29
        const y = 20 + row * 38
        box(x, y, 26, 24, soft)
        line(x, y + 27, 16)
        box(x, y + 32, 9, 3, p.accent, 1.5)
      }),
    )
  }

  if (kind === 'dash') {
    box(8, 20, 16, 72, soft)
      ;[0, 1, 2].forEach((i) => box(28 + i * 22, 20, 19, 14, soft))
    box(28, 38, 64, 30, soft)
    // chart line
    ctx.setLineDash(sketch ? [3 * s, 2.2 * s] : [])
    ctx.strokeStyle = sketch ? ink : p.accent
    ctx.lineWidth = 1.6 * s
    ctx.beginPath()
      ;[
        [31, 62], [40, 56], [49, 59], [58, 48], [67, 51], [76, 43], [89, 45],
      ].forEach(([x, y], i) => (i ? ctx.lineTo(x * s, y * s) : ctx.moveTo(x * s, y * s)))
    ctx.stroke()
    if (sketch) ctx.setLineDash([3 * s, 2.2 * s])
      ;[0, 1, 2, 3, 4, 5].forEach((i) => box(30 + i * 10.5, 90 - (8 + ((i * 7) % 15)), 6, 8 + ((i * 7) % 15), i === 3 ? p.accent : ink, 1))
  }

  return toTexture(canvas, renderer)
}

function drawBeltTexture(p: Palette, renderer: THREE.WebGLRenderer) {
  const { canvas, ctx, size } = makeCanvas(256)
  ctx.fillStyle = p.belt
  ctx.fillRect(0, 0, size, size)
  ctx.strokeStyle = p.tile
  ctx.lineWidth = 3
  ctx.strokeRect(0, 0, size, size)
  ctx.fillStyle = p.tile
  for (let x = 1; x < 8; x++)
    for (let y = 1; y < 4; y++) {
      ctx.beginPath()
      ctx.arc((x * size) / 8, (y * size) / 4, 3.2, 0, Math.PI * 2)
      ctx.fill()
    }
  const tex = toTexture(canvas, renderer)
  tex.wrapS = tex.wrapT = THREE.RepeatWrapping
  tex.repeat.set(1, BELT_LEN / (SPACING / 2))
  return tex
}

function drawGateTexture(p: Palette, renderer: THREE.WebGLRenderer) {
  const { canvas, ctx, size } = makeCanvas(256)
  const g = ctx.createLinearGradient(0, size, 0, 0)
  g.addColorStop(0, p.accent)
  g.addColorStop(1, 'rgba(0,0,0,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  return toTexture(canvas, renderer)
}

/* ---------- scene ---------- */

function buildScene(canvasHost: HTMLDivElement, theme: Theme, reducedMotion: boolean) {
  const p = PALETTE[theme]
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2))
  renderer.outputColorSpace = THREE.SRGBColorSpace
  renderer.toneMapping = THREE.ACESFilmicToneMapping
  renderer.toneMappingExposure = 1
  renderer.shadowMap.enabled = true
  renderer.shadowMap.type = THREE.PCFSoftShadowMap
  renderer.localClippingEnabled = true
  renderer.setClearColor(0x000000, 0)
  canvasHost.appendChild(renderer.domElement)

  const scene = new THREE.Scene()
  const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0.1, 100)
  camera.position.set(12, 10.5, 12)
  camera.lookAt(0, 0.4, 0)

  scene.add(new THREE.HemisphereLight(p.hemiSky, p.hemiGround, p.hemi))
  const sun = new THREE.DirectionalLight('#ffffff', p.sun)
  sun.position.set(6, 12, 4)
  sun.castShadow = true
  sun.shadow.mapSize.set(2048, 2048)
  sun.shadow.camera.left = -10
  sun.shadow.camera.right = 10
  sun.shadow.camera.top = 10
  sun.shadow.camera.bottom = -10
  sun.shadow.bias = -0.0004
  sun.shadow.radius = 6
  scene.add(sun)

  const disposables: { dispose: () => void }[] = []
  const track = <T extends { dispose: () => void }>(item: T) => {
    disposables.push(item)
    return item
  }

  // belt
  const beltTex = track(drawBeltTexture(p, renderer))
  const belt = new THREE.Mesh(
    track(new THREE.BoxGeometry(BELT_W, 0.24, BELT_LEN)),
    track(new THREE.MeshStandardMaterial({ map: beltTex, roughness: 0.85 })),
  )
  belt.position.y = -0.12
  belt.receiveShadow = true
  scene.add(belt)

  const railMat = track(new THREE.MeshStandardMaterial({ color: p.rail, metalness: p.railMetal, roughness: 0.4 }))
  const railGeo = track(new THREE.BoxGeometry(0.14, 0.36, BELT_LEN))
    ;[-1, 1].forEach((side) => {
      const rail = new THREE.Mesh(railGeo, railMat)
      rail.position.set(side * (BELT_W / 2 + 0.07), -0.06, 0)
      rail.castShadow = rail.receiveShadow = true
      scene.add(rail)
    })

  // gate
  const accent = new THREE.Color(p.accent)
  const gate = new THREE.Group()
  const postMat = track(new THREE.MeshStandardMaterial({ color: p.post, metalness: 0.7, roughness: 0.3 }))
  const postGeo = track(new THREE.CylinderGeometry(0.06, 0.06, 2.6, 24))
  const capGeo = track(new THREE.SphereGeometry(0.1, 24, 16))
  const ringGeo = track(new THREE.TorusGeometry(0.11, 0.025, 12, 32))
  const glowMat = track(new THREE.MeshBasicMaterial({ color: accent, toneMapped: false }))
    ;[-1, 1].forEach((side) => {
      const x = side * (BELT_W / 2 + 0.25)
      const post = new THREE.Mesh(postGeo, postMat)
      post.position.set(x, 1.3, 0)
      post.castShadow = true
      const cap = new THREE.Mesh(capGeo, postMat)
      cap.position.set(x, 2.62, 0)
      const ring = new THREE.Mesh(ringGeo, glowMat)
      ring.rotation.x = Math.PI / 2
      ring.position.set(x, 0.05, 0)
      gate.add(post, cap, ring)
    })
  const glassTex = track(drawGateTexture(p, renderer))
  const glassMat = track(
    new THREE.MeshBasicMaterial({
      map: glassTex,
      transparent: true,
      opacity: p.gateGlass,
      side: THREE.DoubleSide,
      depthWrite: false,
      blending: theme === 'dark' ? THREE.AdditiveBlending : THREE.NormalBlending,
    }),
  )
  const glass = new THREE.Mesh(track(new THREE.PlaneGeometry(BELT_W + 0.5, 2.5)), glassMat)
  glass.position.set(0, 1.25, 0)
  glass.renderOrder = 2
  const scanLine = new THREE.Mesh(track(new THREE.BoxGeometry(BELT_W + 0.5, 0.025, 0.05)), glowMat)
  scanLine.position.set(0, 0.012, 0)
  gate.add(glass, scanLine)
  scene.add(gate)

  // block parts: sketch keeps z <= 0, finished keeps z >= 0 (the gate sits at z = 0)
  const sketchClip = [new THREE.Plane(new THREE.Vector3(0, 0, -1), 0)]
  const finishedClip = [new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)]

  const coreGeo = track(new RoundedBoxGeometry(BLOCK, BLOCK, BLOCK, 5, 0.14))
  const faceGeo = track(new THREE.PlaneGeometry(BLOCK * 0.78, BLOCK * 0.78))
  const dotGeo = track(new THREE.CylinderGeometry(0.07, 0.07, 0.02, 24))

  const sketchCore = track(
    new THREE.MeshStandardMaterial({ color: p.sketch, roughness: 0.9, clippingPlanes: sketchClip }),
  )
  const sketchEdges = track(
    new THREE.LineBasicMaterial({ color: p.sketchLine, transparent: true, opacity: 0.7, clippingPlanes: sketchClip }),
  )
  const edgeGeo = track(new THREE.EdgesGeometry(new THREE.BoxGeometry(BLOCK * 1.002, BLOCK * 1.002, BLOCK * 1.002)))
  const finishedCore = track(
    new THREE.MeshStandardMaterial({ color: p.finished, roughness: 0.35, metalness: 0.2, clippingPlanes: finishedClip }),
  )
  const dotMat = track(new THREE.MeshBasicMaterial({ color: accent, toneMapped: false, clippingPlanes: finishedClip }))

  const faceMats = new Map<string, THREE.MeshBasicMaterial>()
  KINDS.forEach((kind) => {
    ;[true, false].forEach((sketch) => {
      const mat = track(
        new THREE.MeshBasicMaterial({
          map: track(drawLayout(kind, p, sketch, renderer)),
          clippingPlanes: sketch ? sketchClip : finishedClip,
          transparent: sketch,
          opacity: sketch ? 0.9 : 1,
        }),
      )
      faceMats.set(`${kind}-${sketch}`, mat)
    })
  })

  const count = Math.round(BELT_LEN / SPACING)
  const blocks: { group: THREE.Group; index: number }[] = []
  for (let i = 0; i < count; i++) {
    const kind = KINDS[i % KINDS.length]
    const group = new THREE.Group()

    const sCore = new THREE.Mesh(coreGeo, sketchCore)
    sCore.castShadow = true
    const sEdges = new THREE.LineSegments(edgeGeo, sketchEdges)
    const fCore = new THREE.Mesh(coreGeo, finishedCore)
    fCore.castShadow = true
    group.add(sCore, sEdges, fCore)

      // faces visible to the camera: +X and +Z
      ; (
        [
          [new THREE.Vector3(BLOCK / 2 + 0.006, 0, 0), Math.PI / 2],
          [new THREE.Vector3(0, 0, BLOCK / 2 + 0.006), 0],
        ] as const
      ).forEach(([pos, rotY], faceIndex) => {
        const faceKind = faceIndex === 0 ? kind : KINDS[(i + 1) % KINDS.length]
          ;[true, false].forEach((sketch) => {
            const face = new THREE.Mesh(faceGeo, faceMats.get(`${faceKind}-${sketch}`)!)
            face.position.copy(pos)
            face.rotation.y = rotY
            if (sketch) face.position.multiplyScalar(1.001)
            group.add(face)
          })
      })

    const dot = new THREE.Mesh(dotGeo, dotMat)
    dot.position.set(BLOCK * 0.28, BLOCK / 2 + 0.01, BLOCK * 0.28)
    group.add(dot)

    group.position.y = BLOCK / 2
    scene.add(group)
    blocks.push({ group, index: i })
  }

  /* ---------- sizing ---------- */
  const resize = () => {
    const w = canvasHost.clientWidth || 1
    const h = canvasHost.clientHeight || 1
    renderer.setSize(w, h, false)
    const aspect = w / h
    const view = aspect < 1 ? 6.4 / aspect : 6.2 // how much of the scene fits vertically
    camera.left = (-view * aspect) / 2
    camera.right = (view * aspect) / 2
    camera.top = view / 2
    camera.bottom = -view / 2
    camera.updateProjectionMatrix()
  }
  resize()

  /* ---------- animation ---------- */
  const frame = (seconds: number) => {
    const travel = (seconds / STEP_TIME) * SPACING

    for (const { group, index } of blocks) {
      // blocks travel from -Z (sketch side) to +Z (finished side)
      let z = ((index * SPACING + travel) % BELT_LEN) - BELT_LEN / 2 + SPACING / 2
      if (z > BELT_LEN / 2) z -= BELT_LEN
      group.position.z = z
    }

    beltTex.offset.y = travel / (SPACING / 2) // keep the belt tiles moving with the blocks

    // gate glows harder while a block passes through it
    const near = blocks.reduce((m, b) => Math.min(m, Math.abs(b.group.position.z)), Infinity)
    const pulse = Math.max(0, 1 - near / BLOCK)
    glassMat.opacity = p.gateGlass * (1 + pulse * 1.6)
    glowMat.color.copy(accent).multiplyScalar(1 + pulse * (theme === 'dark' ? 1.2 : 0.4))

    renderer.render(scene, camera)
  }

  return {
    renderer,
    frame,
    resize,
    reducedMotion,
    dispose() {
      disposables.forEach((d) => d.dispose())
      renderer.dispose()
      renderer.domElement.remove()
    },
  }
}

export default function ConveyorScene({ onFail }: { onFail?: () => void }) {
  const hostRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const host = hostRef.current
    if (!host) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let app: ReturnType<typeof buildScene> | null = null
    let raf = 0
    let visible = true
    let elapsed = 1.4 // start mid-move so the first frame already looks alive
    let last = performance.now()

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop)
      const delta = Math.min((now - last) / 1000, 0.1)
      last = now
      if (!app || !visible || document.hidden) return
      elapsed += delta
      app.frame(elapsed)
    }

    const start = () => {
      cancelAnimationFrame(raf)
      app?.dispose()
      try {
        app = buildScene(host, currentTheme(), motionQuery.matches)
      } catch {
        app = null
        onFail?.()
        return
      }
      app.frame(elapsed)
      if (!motionQuery.matches) {
        last = performance.now()
        raf = requestAnimationFrame(loop)
      }
    }

    start()

    const themeObserver = new MutationObserver(start)
    themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] })

    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting
      last = performance.now()
    })
    visibility.observe(host)

    const sizeObserver = new ResizeObserver(() => {
      if (!app) return
      app.resize()
      app.frame(elapsed)
    })
    sizeObserver.observe(host)

    motionQuery.addEventListener('change', start)

    return () => {
      cancelAnimationFrame(raf)
      themeObserver.disconnect()
      visibility.disconnect()
      sizeObserver.disconnect()
      motionQuery.removeEventListener('change', start)
      app?.dispose()
    }
  }, [onFail])

  return <div ref={hostRef} className="hero-scene-canvas" aria-hidden="true" />
}
