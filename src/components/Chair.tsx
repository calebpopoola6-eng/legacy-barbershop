import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { buildChair } from './chairModel'

const std = (color: string, roughness = .6, metalness = 0, glow = '#000000') =>
  new THREE.MeshStandardMaterial({ color, roughness, metalness, emissive: glow, emissiveIntensity: 2.5 })

function buildRoom(scene: THREE.Scene) {
  const wood = std('#1d110b', .45), trim = std('#a77b3b', .35, .9), top = std('#0d0b0a', .2, .3)
  const mirror = std('#2a211a', .08, 1), lamp = std('#ffd08a', .4, 0, '#ffa94d'), amber = std('#4a1f0a', .15, .4)
  const box = (w: number, h: number, d: number, m: THREE.Material, x: number, y: number, z: number) => {
    const o = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m)
    o.position.set(x, y, z); o.receiveShadow = true; scene.add(o)
  }
  const c = document.createElement('canvas'); c.width = c.height = 128
  const g = c.getContext('2d')!
  g.fillStyle = '#8a7458'; g.fillRect(0, 0, 128, 128)
  g.fillStyle = '#14100d'; g.fillRect(0, 0, 64, 64); g.fillRect(64, 64, 64, 64)
  const tiles = new THREE.CanvasTexture(c)
  tiles.wrapS = tiles.wrapT = THREE.RepeatWrapping; tiles.repeat.set(12, 12); tiles.colorSpace = THREE.SRGBColorSpace; tiles.anisotropy = 8
  const floor = new THREE.Mesh(new THREE.PlaneGeometry(20, 20), new THREE.MeshStandardMaterial({ map: tiles, roughness: .35, metalness: .2 }))
  floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; scene.add(floor)

  box(20, 7, .2, wood, 0, 3.5, -3.6)
  for (let x = -8; x <= 8; x += 1.6) box(.06, 7, .05, trim, x, 3.5, -3.48)
  box(16, .95, .8, wood, 0, .48, -3.1)
  box(16, .08, .9, top, 0, 1, -3.08)
  box(16, .03, .02, trim, 0, .75, -2.69)
  for (const x of [-3.2, 0, 3.2]) {
    box(1.9, 2.1, .04, trim, x, 2.25, -3.46)
    box(1.78, 1.98, .05, mirror, x, 2.25, -3.44)
    for (let i = 0; i < 7; i++) {
      const h = .2 + (i % 3) * .07
      box(.09, h, .09, amber, x - .6 + i * .2, 1.04 + h / 2, -2.95)
    }
  }
  for (const x of [-4.8, -1.6, 1.6, 4.8]) {
    box(.12, .34, .12, lamp, x, 2.6, -3.3)
    box(.2, .05, .16, trim, x, 2.4, -3.34)
    const light = new THREE.PointLight('#ff9d42', 6, 5, 1.6)
    light.position.set(x, 2.6, -3); scene.add(light)
  }
}

export default function Chair() {
  const host = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = host.current!
    const hero = el.closest('section')!
    let renderer: THREE.WebGLRenderer
    try { renderer = new THREE.WebGLRenderer({ antialias: true }) } catch { return }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75))
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.shadowMap.enabled = true
    el.appendChild(renderer.domElement)
    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#0b0806')
    scene.fog = new THREE.Fog('#0b0806', 7, 16)
    const pmrem = new THREE.PMREMGenerator(renderer)
    scene.environment = pmrem.fromScene(new RoomEnvironment(), .04).texture
    scene.environmentIntensity = .35
    const key = new THREE.SpotLight('#ffe0b0', 70, 14, .6, .7)
    key.position.set(1.8, 4.6, 2.8); key.castShadow = true; key.shadow.mapSize.set(1024, 1024); key.shadow.bias = -.0005
    scene.add(key)
    buildRoom(scene)
    const chair = buildChair(scene)
    const camera = new THREE.PerspectiveCamera(38, 1, .1, 40)

    let angle = -.45, last = 0, dragging = false, zoom = 0
    const down = (e: PointerEvent) => { dragging = true; last = e.clientX; el.setPointerCapture(e.pointerId) }
    const move = (e: PointerEvent) => { if (dragging) { angle += (e.clientX - last) * .01; last = e.clientX } }
    const up = () => { dragging = false }
    el.addEventListener('pointerdown', down)
    el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up)
    el.addEventListener('pointercancel', up)

    const draw = () => {
      const { clientWidth: w, clientHeight: h } = el
      const range = hero.offsetHeight - window.innerHeight
      const target = Math.max(0, Math.min(1, -hero.getBoundingClientRect().top / (range || 1)))
      zoom += (target - zoom) * .12
      const narrow = w < 860
      // Camera stops: wide shot, chair beside the second message, close-up of the leather.
      const stops = [[1.1, 2.1, narrow ? 8.2 : 5.6, 1.05, .2], [.5, 1.85, narrow ? 7 : 4.3, 1.15, .22], [-.6, 1.9, 2.3, 1.55, 0]]
      const t = zoom * 2, n = Math.min(1, Math.floor(t)), f = t - n, k = f * f * (3 - 2 * f)
      const [x, y, z, look, shift] = stops[n].map((v, i) => v + (stops[n + 1][i] - v) * k)
      camera.position.set(x, y, z)
      camera.lookAt(0, look, 0)
      camera.setViewOffset(w, h, narrow ? 0 : -w * shift, narrow ? h * shift * .75 : 0, w, h)
      chair.rotation.y = angle + zoom * .9
      hero.style.setProperty('--zoom', String(zoom))
      hero.style.setProperty('--second', String(Math.max(0, 1 - Math.abs(zoom - .52) * 4.5)))
      renderer.render(scene, camera)
    }
    const size = new ResizeObserver(() => {
      renderer.setSize(el.clientWidth, el.clientHeight)
      camera.aspect = el.clientWidth / el.clientHeight
      draw()
    })
    size.observe(el)
    const seen = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? draw : null))
    seen.observe(hero)
    return () => {
      renderer.setAnimationLoop(null)
      size.disconnect(); seen.disconnect()
      el.removeEventListener('pointerdown', down)
      el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up)
      el.removeEventListener('pointercancel', up)
      pmrem.dispose(); renderer.dispose(); renderer.domElement.remove()
    }
  }, [])
  return <div ref={host} className="chair-3d" role="img" aria-label="3D barber chair. Drag to rotate." />
}
