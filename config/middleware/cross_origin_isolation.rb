# Middleware to add COOP/COEP headers for SharedArrayBuffer support.
# Required for zero-copy WASM<->JS communication via SharedArrayBuffer.
class CrossOriginIsolation
  def initialize(app)
    @app = app
  end

  def call(env)
    status, headers, body = @app.call(env)

    headers["Cross-Origin-Opener-Policy"] = "same-origin"
    headers["Cross-Origin-Embedder-Policy"] = "credentialless"

    [status, headers, body]
  end
end
