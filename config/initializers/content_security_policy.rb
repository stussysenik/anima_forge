# CSP configured for WASM execution, WebGPU compute shaders, and Google Fonts.
Rails.application.configure do
  config.content_security_policy do |policy|
    policy.default_src :self
    policy.font_src    :self, :data, "https://fonts.gstatic.com"
    policy.img_src     :self, :data, :blob
    policy.object_src  :none
    policy.script_src  :self, :unsafe_eval, :wasm_unsafe_eval
    policy.style_src   :self, :unsafe_inline, "https://fonts.googleapis.com"
    policy.worker_src  :self, :blob
    policy.connect_src :self, :blob
  end
end
