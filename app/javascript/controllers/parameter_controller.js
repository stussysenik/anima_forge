import { Controller } from "@hotwired/stimulus"

// Manages parameter sliders/inputs and dispatches change events.
// Other controllers (preview, wasm) listen for these events.
export default class extends Controller {
  static targets = ["control", "valueDisplay"]

  connect() {
    this.params = this.#collectDefaults()
  }

  onChange(event) {
    const input = event.currentTarget
    const name = input.dataset.paramName
    const unit = input.dataset.paramUnit || ""

    let value
    if (input.type === "checkbox") {
      value = input.checked
    } else {
      value = input.value
    }

    this.params[name] = value

    // Update display
    this.valueDisplayTargets.forEach(display => {
      if (display.dataset.paramName === name) {
        display.textContent = input.type === "checkbox" ? (value ? "on" : "off") : `${value}${unit}`
      }
    })

    // Dispatch event for other controllers to react
    this.dispatch("changed", {
      detail: { name, value, params: { ...this.params } }
    })
  }

  #collectDefaults() {
    const params = {}
    this.element.querySelectorAll("[data-param-name]").forEach(input => {
      if (input.tagName === "SPAN") return // skip display elements
      const name = input.dataset.paramName
      if (input.type === "checkbox") {
        params[name] = input.checked
      } else {
        params[name] = input.value
      }
    })
    return params
  }
}
