// Bridge between Stimulus parameter controllers and animation modules.
// Normalizes parameter values and provides typed access.

export class ParameterBridge {
  constructor(defaults = {}) {
    this.values = { ...defaults }
    this.listeners = new Set()
  }

  get(name) {
    return this.values[name]
  }

  getFloat(name, fallback = 0) {
    const v = this.values[name]
    if (v === undefined || v === null) return fallback
    const parsed = parseFloat(v)
    return isNaN(parsed) ? fallback : parsed
  }

  getBool(name, fallback = false) {
    const v = this.values[name]
    if (v === undefined || v === null) return fallback
    if (typeof v === "boolean") return v
    return v === "true" || v === "1"
  }

  getString(name, fallback = "") {
    return String(this.values[name] ?? fallback)
  }

  update(params) {
    Object.assign(this.values, params)
    this.#notify()
  }

  onChange(listener) {
    this.listeners.add(listener)
    return () => this.listeners.delete(listener)
  }

  #notify() {
    for (const listener of this.listeners) {
      listener(this.values)
    }
  }

  toJSON() {
    return { ...this.values }
  }
}
