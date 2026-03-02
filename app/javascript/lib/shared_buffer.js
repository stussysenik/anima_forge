// SharedArrayBuffer bridge for zero-copy WASM <-> GPU data transfer.
// Requires COOP/COEP headers (set by CrossOriginIsolation middleware).

export function isSharedArrayBufferAvailable() {
  return typeof SharedArrayBuffer !== "undefined"
}

export function isCrossOriginIsolated() {
  return window.crossOriginIsolated === true
}

// Create a Float32Array backed by SharedArrayBuffer
export function createSharedFloat32Array(length) {
  if (!isSharedArrayBufferAvailable()) {
    console.warn("[shared_buffer] SharedArrayBuffer not available, using regular ArrayBuffer")
    return new Float32Array(length)
  }
  const sab = new SharedArrayBuffer(length * Float32Array.BYTES_PER_ELEMENT)
  return new Float32Array(sab)
}

// Create a view into WASM memory at a given pointer.
// If WASM exports a shared memory, the view is directly usable by GPU.
export function wasmMemoryView(wasmExports, ptr, length) {
  const memory = wasmExports.memory
  if (!memory) {
    throw new Error("WASM module has no exported memory")
  }
  return new Float32Array(memory.buffer, ptr, length)
}
