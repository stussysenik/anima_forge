import { Controller } from "@hotwired/stimulus"

// Manages the Three.js preview canvas lifecycle.
// Lazy-loads Three.js and recipe modules via dynamic import.
export default class extends Controller {
  static targets = ["canvas"]
  static values = {
    recipe: String,  // e.g. "recipes/objects/position_tween"
    type: String     // "threejs" | "canvas2d" | "remotion"
  }

  async connect() {
    this.params = {}
    this.animating = false
    this.ctx = null

    // Listen for parameter changes
    document.addEventListener("parameter:changed", this.#onParamChange.bind(this))

    // Resize canvas to container
    this.#resizeCanvas()

    // Lazy-load and initialize recipe module
    if (this.recipeValue) {
      await this.#loadRecipe()
    }
  }

  disconnect() {
    this.animating = false
    document.removeEventListener("parameter:changed", this.#onParamChange.bind(this))
    if (this.ctx?.renderer) {
      this.ctx.renderer.dispose()
    }
  }

  async #loadRecipe() {
    try {
      // Dynamic import of recipe module
      const module = await import(`../${this.recipeValue}.js`)
      this.recipeModule = module

      if (module.setup) {
        this.ctx = await module.setup(this.canvasTarget, this.params)
      }

      this.animating = true
      this.#animate(0)
    } catch (e) {
      console.warn(`[preview] Failed to load recipe: ${this.recipeValue}`, e)
      this.#showFallback()
    }
  }

  #animate(time) {
    if (!this.animating) return

    if (this.recipeModule?.animate && this.ctx) {
      this.recipeModule.animate(this.ctx, this.params, time / 1000)
    }

    requestAnimationFrame(t => this.#animate(t))
  }

  #onParamChange(event) {
    this.params = { ...this.params, ...event.detail?.params }
  }

  #resizeCanvas() {
    const canvas = this.canvasTarget
    const rect = canvas.parentElement.getBoundingClientRect()
    canvas.width = rect.width
    canvas.height = rect.height
  }

  #showFallback() {
    const canvas = this.canvasTarget
    const ctx = canvas.getContext("2d")
    if (!ctx) return
    ctx.fillStyle = "#1a1a1a"
    ctx.fillRect(0, 0, canvas.width, canvas.height)
    ctx.fillStyle = "#6b6b6b"
    ctx.font = "14px Inter, sans-serif"
    ctx.textAlign = "center"
    ctx.fillText("Preview loading...", canvas.width / 2, canvas.height / 2)
  }
}
