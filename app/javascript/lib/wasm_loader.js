// WASM module loader with caching and SharedArrayBuffer support.
// Loads Zig-compiled WASM from /wasm/*.wasm

const moduleCache = new Map()

export async function loadWasmModule(name, options = {}) {
  if (moduleCache.has(name)) {
    return moduleCache.get(name)
  }

  const response = await fetch(`/wasm/${name}.wasm`)
  if (!response.ok) {
    throw new Error(`Failed to fetch WASM module: ${name} (${response.status})`)
  }

  const bytes = await response.arrayBuffer()

  const importObject = {
    env: {}
  }

  // If SharedArrayBuffer is available and requested, use shared memory
  if (options.sharedMemory && typeof SharedArrayBuffer !== "undefined") {
    importObject.env.memory = new WebAssembly.Memory({
      initial: options.initialPages || 256,
      maximum: options.maxPages || 512,
      shared: true
    })
  }

  const { instance } = await WebAssembly.instantiate(bytes, importObject)

  const exports = instance.exports
  moduleCache.set(name, exports)

  return exports
}

// Convenience function to get memory view from a WASM module
export function getMemoryView(wasmExports, ptr, length) {
  const memory = wasmExports.memory
  return new Float32Array(memory.buffer, ptr, length)
}

// Clear module cache (for hot reloading)
export function clearWasmCache() {
  moduleCache.clear()
}
