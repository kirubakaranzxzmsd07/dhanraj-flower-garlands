import * as THREE from 'three'
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js'

// A canvas with a camera and warm lights. It only draws while it is on screen.
export function createStage(canvas, onFrame) {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75))
  renderer.toneMapping = THREE.NeutralToneMapping

  const scene = new THREE.Scene()
  const pmrem = new THREE.PMREMGenerator(renderer)
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture
  scene.environmentIntensity = 0.4
  scene.add(new THREE.HemisphereLight('#fff4e6', '#7a2a0c', 1))
  const key = new THREE.DirectionalLight('#fff0dc', 2.6)
  key.position.set(3, 4, 5)
  const rim = new THREE.DirectionalLight('#ffb37a', 1.6)
  rim.position.set(-4, 1, -3)
  scene.add(key, rim)

  const camera = new THREE.PerspectiveCamera(30, 1, 0.1, 50)

  // Step back until the whole garland (about 2.6 wide, 4.8 tall) fits, with a little room
  function fit() {
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    renderer.setSize(w, h, false)
    camera.aspect = w / h
    const t = 2 * Math.tan(THREE.MathUtils.degToRad(15))
    camera.position.set(0, 0, Math.max(5 / t, 2.8 / (t * camera.aspect)))
    camera.updateProjectionMatrix()
  }
  fit()
  const resize = new ResizeObserver(fit)
  resize.observe(canvas)

  const draw = (time) => {
    onFrame(time / 1000)
    renderer.render(scene, camera)
  }
  const watch = new IntersectionObserver(([entry]) => renderer.setAnimationLoop(entry.isIntersecting ? draw : null))
  watch.observe(canvas)

  return {
    scene,
    camera,
    renderer,
    dispose() {
      watch.disconnect()
      resize.disconnect()
      renderer.setAnimationLoop(null)
      renderer.dispose()
      pmrem.dispose()
    },
  }
}
