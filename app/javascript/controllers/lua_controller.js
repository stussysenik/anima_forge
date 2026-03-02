import { Controller } from "@hotwired/stimulus"

// Manages Lua code execution via Wasmoon (Lua 5.4 WASM VM).
// Lazy-loads the VM only when the "Run" button is clicked.
export default class extends Controller {
  static values = {
    code: String
  }

  async run() {
    const button = this.element
    const originalText = button.textContent
    button.textContent = "Running..."
    button.disabled = true

    try {
      const { LuaFactory } = await import("wasmoon")
      const factory = new LuaFactory()
      const lua = await factory.createEngine()

      // Capture print output
      const output = []
      lua.global.set("print", (...args) => {
        output.push(args.join("\t"))
      })

      await lua.doString(this.codeValue)
      lua.global.close()

      this.#showOutput(output.join("\n"))
    } catch (e) {
      this.#showOutput(`Error: ${e.message}`)
    } finally {
      button.textContent = originalText
      button.disabled = false
    }
  }

  #showOutput(text) {
    // Find or create output panel next to the button
    let outputEl = this.element.parentElement.querySelector(".lua-output")
    if (!outputEl) {
      outputEl = document.createElement("pre")
      outputEl.className = "lua-output text-xs font-mono text-green-400 bg-black/30 rounded-md p-3 mt-2 max-h-48 overflow-auto"
      this.element.parentElement.appendChild(outputEl)
    }
    outputEl.textContent = text
  }
}
