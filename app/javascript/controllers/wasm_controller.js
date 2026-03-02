import { Controller } from "@hotwired/stimulus"

// Loads Zig WASM modules and registers them in a global registry.
// Other controllers access WASM functions via window.AnimaForge.wasm.
export default class extends Controller {
  static values = {
    module: String // e.g. "math_primitives"
  }

  async connect() {
    window.AnimaForge = window.AnimaForge || { wasm: {} }

    if (this.moduleValue && !window.AnimaForge.wasm[this.moduleValue]) {
      await this.#loadModule(this.moduleValue)
    }
  }

  async #loadModule(name) {
    try {
      const response = await fetch(`/wasm/${name}.wasm`)
      const bytes = await response.arrayBuffer()
      const { instance } = await WebAssembly.instantiate(bytes, {
        env: {
          memory: new WebAssembly.Memory({ initial: 256, maximum: 512, shared: true })
        }
      })
      window.AnimaForge.wasm[name] = instance.exports
      console.log(`[wasm] Loaded ${name}`)
    } catch (e) {
      console.warn(`[wasm] Failed to load ${name}:`, e)
    }
  }
}
