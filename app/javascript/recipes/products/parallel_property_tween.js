import * as THREE from "three"

export async function setup(canvas) {
  const width = canvas.width || canvas.clientWidth || 800
  const height = canvas.height || canvas.clientHeight || 450

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a0a)

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
  camera.position.set(0, 2, 5)
  camera.lookAt(0, 0.5, 0)

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  // Ground
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(10, 10),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 })
  )
  ground.rotation.x = -Math.PI / 2
  scene.add(ground)
  scene.add(new THREE.GridHelper(10, 20, 0x333333, 0x222222))

  // Animated cube
  const cube = new THREE.Mesh(
    new THREE.BoxGeometry(0.8, 0.8, 0.8),
    new THREE.MeshStandardMaterial({
      color: 0x4db8c7,
      transparent: true,
      roughness: 0.3,
      metalness: 0.1,
    })
  )
  cube.position.y = 0.5
  scene.add(cube)

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.4))
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8)
  dirLight.position.set(5, 8, 5)
  scene.add(dirLight)

  return { scene, camera, renderer, cube }
}

export function animate(ctx, params, time) {
  const { cube, renderer, scene, camera } = ctx
  const duration = parseFloat(params.duration) || 2.0
  const stagger = parseFloat(params.stagger) || 0

  const t = (time % duration) / duration
  const pingpong = (tt) => tt < 0.5 ? tt * 2 : 2 - tt * 2
  const lerp = (a, b, tt) => a + (b - a) * tt

  const staggerOffset = (idx) => {
    const offset = t - stagger * idx
    return Math.max(0, Math.min(1, offset < 0 ? offset + 1 : offset))
  }

  // Product combinator: animate each property independently in parallel
  const animPos = params.animate_position !== "false" && params.animate_position !== false
  const animRot = params.animate_rotation !== "false" && params.animate_rotation !== false
  const animScale = params.animate_scale !== "false" && params.animate_scale !== false
  const animOpacity = params.animate_opacity !== "false" && params.animate_opacity !== false

  if (animPos) {
    const pt = pingpong(staggerOffset(0))
    cube.position.x = lerp(-2, 2, pt)
  } else {
    cube.position.x = 0
  }

  if (animRot) {
    const rt = staggerOffset(1)
    cube.rotation.y = lerp(0, Math.PI * 2, rt)
  } else {
    cube.rotation.y = 0
  }

  if (animScale) {
    const st = pingpong(staggerOffset(2))
    const s = lerp(0.5, 1.5, st)
    cube.scale.set(s, s, s)
  } else {
    cube.scale.set(1, 1, 1)
  }

  if (animOpacity) {
    const ot = pingpong(staggerOffset(3))
    cube.material.opacity = lerp(0.3, 1.0, ot)
  } else {
    cube.material.opacity = 1.0
  }

  renderer.render(scene, camera)
}
