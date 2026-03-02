class CodeExample < ApplicationRecord
  belongs_to :recipe

  validates :language, presence: true, inclusion: { in: %w[javascript wgsl zig lua ruby] }
  validates :label, presence: true
  validates :source_code, presence: true
  validates :runtime, presence: true, inclusion: { in: %w[browser wasm lua_vm server] }
end
