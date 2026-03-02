import * as THREE from "three"

export async function setup(canvas) {
  const width = canvas.width || canvas.clientWidth || 800
  const height = canvas.height || canvas.clientHeight || 450

  const scene = new THREE.Scene()
  scene.background = new THREE.Color(0x0a0a0a)

  const camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100)
  camera.position.set(0, 2.5, 6)
  camera.lookAt(0, 0.3, 0)

  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true })
  renderer.setSize(width, height)
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

  // Ground plane
  const ground = new THREE.Mesh(
    new THREE.PlaneGeometry(12, 12),
    new THREE.MeshStandardMaterial({ color: 0x1a1a1a, roughness: 0.9 })
  )
  ground.rotation.x = -Math.PI / 2
  scene.add(ground)

  // Grid helper
  const grid = new THREE.GridHelper(12, 24, 0x333333, 0x222222)
  scene.add(grid)

  // Animated sphere
  const sphere = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 32, 32),
    new THREE.MeshStandardMaterial({
      color: 0xe8927c,
      roughness: 0.3,
      metalness: 0.1,
    })
  )
  sphere.position.y = 0.35
  scene.add(sphere)

  // Start/end markers
  const markerGeo = new THREE.RingGeometry(0.3, 0.35, 32)
  const startMarker = new THREE.Mesh(
    markerGeo,
    new THREE.MeshBasicMaterial({ color: 0x4a4a4a, side: THREE.DoubleSide })
  )
  startMarker.rotation.x = -Math.PI / 2
  startMarker.position.y = 0.01
  scene.add(startMarker)

  const endMarker = startMarker.clone()
  scene.add(endMarker)

  // Lighting
  scene.add(new THREE.AmbientLight(0xffffff, 0.5))
  const dirLight = new THREE.DirectionalLight(0xffffff, 0.8)
  dirLight.position.set(5, 8, 5)
  dirLight.castShadow = false
  scene.add(dirLight)

  // Trail line
  const trailPositions = new Float32Array(300)
  const trailGeo = new THREE.BufferGeometry()
  trailGeo.setAttribute("position", new THREE.BufferAttribute(trailPositions, 3))
  const trail = new THREE.Line(
    trailGeo,
    new THREE.LineBasicMaterial({ color: 0xe8927c, opacity: 0.3, transparent: true })
  )
  scene.add(trail)

  return { scene, camera, renderer, sphere, startMarker, endMarker, trail, trailGeo, trailPositions }
}

export function animate(ctx, params, time) {
  const { sphere, renderer, scene, camera, startMarker, endMarker, trail, trailGeo, trailPositions } = ctx

  const duration = parseFloat(params.duration) || 2.0
  const startX = parseFloat(params.start_x) ?? -3
  const endX = parseFloat(params.end_x) ?? 3
  const loopMode = params.loop || "repeat"

  // Position markers
  startMarker.position.x = startX
  endMarker.position.x = endX

  // Normalized time
  let t = (time % duration) / duration
  if (loopMode === "pingpong") {
    t = t < 0.5 ? t * 2 : 2 - t * 2
  } else if (loopMode === "once") {
    t = Math.min(time / duration, 1)
  }

  // Linear interpolation
  const lerp = (a, b, t) => a + (b - a) * t
  sphere.position.x = lerp(startX, endX, t)

  // Update trail
  const trailCount = 100
  for (let i = 0; i < trailCount; i++) {
    const tt = i / (trailCount - 1)
    trailPositions[i * 3] = lerp(startX, endX, tt)
    trailPositions[i * 3 + 1] = 0.02
    trailPositions[i * 3 + 2] = 0
  }
  trailGeo.attributes.position.needsUpdate = true
  trailGeo.setDrawRange(0, trailCount)

  renderer.render(scene, camera)
}
