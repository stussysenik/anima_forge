import * as THREE from "three"

export async function setup(canvas) {
  const width = canvas.width || canvas.clientWidth || 800
  const height = canvas.height || canvas.clientHeight || 450

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a0a)

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
  camera.position.set(0, 0, 5)

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  // Endpoint sphere A
  const sphereA = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0xff6b6b, roughness: 0.3 })
  )
  sphereA.position.x = -2
  scene.add(sphereA)

  // Endpoint sphere B
  const sphereB = new THREE.Mesh(
    new THREE.SphereGeometry(0.4, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0x4ecdc4, roughness: 0.3 })
  )
  sphereB.position.x = 2
  scene.add(sphereB)

  // Interpolated sphere (center)
  const sphereC = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 32, 32),
    new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.2, metalness: 0.1 })
  )
  scene.add(sphereC)

  // Gradient bar below
  const barCount = 50
  const bars = []
  for (let i = 0; i < barCount; i++) {
    const bar = new THREE.Mesh(
      new THREE.BoxGeometry(4 / barCount, 0.15, 0.15),
      new THREE.MeshStandardMaterial({ roughness: 0.5 })
    )
    bar.position.set(-2 + (i / (barCount - 1)) * 4, -1.2, 0)
    scene.add(bar)
    bars.push(bar)
  }

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.5))
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8)
  dirLight.position.set(3, 5, 3)
  scene.add(dirLight)

  return { scene, camera, renderer, sphereA, sphereB, sphereC, bars }
}

export function animate(ctx, params, time) {
  const { sphereC, sphereA, sphereB, bars, renderer, scene, camera } = ctx

  const colorA = new THREE.Color(params.color_a || "#ff6b6b")
  const colorB = new THREE.Color(params.color_b || "#4ecdc4")

  sphereA.material.color.copy(colorA)
  sphereB.material.color.copy(colorB)

  // Use slider value if provided, otherwise animate
  let t = params.t !== undefined ? parseFloat(params.t) : (Math.sin(time * 0.8) * 0.5 + 0.5)

  // Lerp color and position
  const lerpedColor = colorA.clone().lerp(colorB, t)
  sphereC.material.color.copy(lerpedColor)
  sphereC.position.x = -2 + 4 * t

  // Update gradient bar
  for (let i = 0; i < bars.length; i++) {
    const barT = i / (bars.length - 1)
    bars[i].material.color.copy(colorA.clone().lerp(colorB, barT))
  }

  renderer.render(scene, camera)
}
